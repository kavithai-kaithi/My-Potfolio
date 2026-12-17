import time
import json
from datetime import datetime, timezone
from contextlib import asynccontextmanager
from typing import List, Optional

from fastapi import FastAPI, HTTPException, Request, Response, status, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .database import init_db, get_db, check_db_health
from .schemas import (
    ContactMessageCreate,
    ContactMessageResponse,
    ContactSubmissionResult,
    AnalyticsEventCreate,
    SystemStatsResponse,
    HealthCheckResponse
)
from .rate_limiter import contact_limiter, analytics_limiter

START_TIME = time.time()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Ensure SQLite database schema & WAL mode are initialized
    init_db()
    print("✓ [Database] SQLite WAL Database initialized successfully at backend/portfolio.db")
    yield
    # Shutdown
    print("✓ [Backend] FastAPI Portfolio Backend shutdown complete.")

app = FastAPI(
    title="Bala Subbramanian I — Full-Stack Portfolio Backend",
    description="Production-ready FastAPI backend powering recruiter inquiries, interactive telemetry, and SQLite database persistence.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Middleware: Enable local development & cloud production deployment
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = (time.time() - start_time) * 1000
    response.headers["X-Process-Time"] = f"{process_time:.2f}ms"
    return response

# -------------------------------------------------------------
# 1. Health & System Status Endpoints
# -------------------------------------------------------------
@app.get("/api/health", response_model=HealthCheckResponse, tags=["Health"])
def health_check():
    """Verify backend API service and SQLite database responsiveness."""
    db_ok = check_db_health()
    return HealthCheckResponse(
        status="healthy" if db_ok else "degraded",
        timestamp=datetime.now(timezone.utc).isoformat(),
        version="1.0.0",
        environment="production",
        database_connected=db_ok,
        server_time=datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    )

# -------------------------------------------------------------
# 2. Contact Message Persistence Endpoints
# -------------------------------------------------------------
@app.post("/api/contact", response_model=ContactSubmissionResult, status_code=status.HTTP_201_CREATED, tags=["Contact"])
def submit_contact_message(message_in: ContactMessageCreate, request: Request):
    """
    Production contact submission handler.
    Validates input with Pydantic, checks rate limits, and persists into SQLite.
    """
    # Rate Limiting based on client IP
    client_ip = request.client.host if request.client else "127.0.0.1"
    if not contact_limiter.is_allowed(client_ip):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit reached: Maximum 5 inquiries per 10 minutes. Please try again shortly."
        )

    user_agent = request.headers.get("user-agent", "Unknown")

    try:
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO contact_messages (name, email, subject, message, ip_address, user_agent, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (
                message_in.name,
                message_in.email,
                message_in.subject or "Portfolio Inquiry",
                message_in.message,
                client_ip,
                user_agent,
                datetime.now(timezone.utc).isoformat()
            ))
            inquiry_id = cursor.lastrowid

            # Also record an analytics event for contact submission
            cursor.execute("""
                INSERT INTO analytics_events (event_type, event_label, metadata, ip_hash)
                VALUES ('contact_submit', ?, ?, ?)
            """, (
                f"Inquiry from {message_in.name}",
                json.dumps({"subject": message_in.subject, "email": message_in.email}),
                client_ip
            ))

        return ContactSubmissionResult(
            success=True,
            message="Thank you! Your message has been securely recorded into the database. Bala will reach out shortly.",
            inquiry_id=inquiry_id,
            received_at=datetime.now(timezone.utc).isoformat()
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error while saving message: {str(e)}"
        )

@app.get("/api/contact/messages", response_model=List[ContactMessageResponse], tags=["Contact"])
def get_contact_messages(limit: int = Query(50, ge=1, le=200)):
    """
    Retrieve stored recruiter inquiries from SQLite database.
    Ready for interviewer verification and admin inspection.
    """
    try:
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                SELECT id, name, email, subject, message, is_read, created_at
                FROM contact_messages
                ORDER BY id DESC
                LIMIT ?
            """, (limit,))
            rows = cursor.fetchall()

            messages = []
            for row in rows:
                messages.append(ContactMessageResponse(
                    id=row["id"],
                    name=row["name"],
                    email=row["email"],
                    subject=row["subject"],
                    message=row["message"],
                    is_read=bool(row["is_read"]),
                    created_at=str(row["created_at"])
                ))
            return messages
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch stored messages: {str(e)}"
        )

# -------------------------------------------------------------
# 3. Analytics & Telemetry Endpoints
# -------------------------------------------------------------
@app.post("/api/analytics/event", status_code=status.HTTP_201_CREATED, tags=["Analytics"])
def record_analytics_event(event: AnalyticsEventCreate, request: Request):
    """
    Log real engagement metrics: resume downloads, project case study reads, and page visits.
    """
    client_ip = request.client.host if request.client else "127.0.0.1"
    if not analytics_limiter.is_allowed(client_ip):
        return {"status": "rate_limited_ignored"}

    try:
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO analytics_events (event_type, event_label, metadata, ip_hash)
                VALUES (?, ?, ?, ?)
            """, (
                event.event_type,
                event.event_label or "",
                json.dumps(event.metadata or {}),
                client_ip
            ))

            # If project view, increment project counter
            if event.event_type == "project_view" and event.event_label:
                project_id = str(event.event_label)
                cursor.execute("""
                    INSERT INTO project_views (project_id, view_count, last_viewed_at)
                    VALUES (?, 1, CURRENT_TIMESTAMP)
                    ON CONFLICT(project_id) DO UPDATE SET
                        view_count = view_count + 1,
                        last_viewed_at = CURRENT_TIMESTAMP;
                """, (project_id,))

        return {"status": "logged", "event_type": event.event_type}
    except Exception as e:
        # Analytics never blocks client flow
        return {"status": "error", "detail": str(e)}

@app.get("/api/analytics/stats", response_model=SystemStatsResponse, tags=["Analytics"])
def get_system_stats():
    """
    Fetch verified live system metrics computed directly from SQLite database.
    """
    uptime = time.time() - START_TIME
    try:
        with get_db() as conn:
            cursor = conn.cursor()

            # Message counts
            cursor.execute("SELECT COUNT(*) FROM contact_messages;")
            total_messages = cursor.fetchone()[0]

            cursor.execute("SELECT COUNT(*) FROM contact_messages WHERE is_read = 0;")
            unread_messages = cursor.fetchone()[0]

            # Resume downloads
            cursor.execute("SELECT COUNT(*) FROM analytics_events WHERE event_type = 'resume_download';")
            resume_downloads = cursor.fetchone()[0]

            # Total page views
            cursor.execute("SELECT COUNT(*) FROM analytics_events WHERE event_type = 'page_view';")
            total_page_views = cursor.fetchone()[0]

            # Project view rankings
            cursor.execute("""
                SELECT project_id, view_count, last_viewed_at
                FROM project_views
                ORDER BY view_count DESC
                LIMIT 5;
            """)
            top_projects = [
                {"project_id": row["project_id"], "view_count": row["view_count"], "last_viewed_at": str(row["last_viewed_at"])}
                for row in cursor.fetchall()
            ]

        return SystemStatsResponse(
            total_messages=total_messages,
            unread_messages=unread_messages,
            resume_downloads=resume_downloads,
            total_page_views=total_page_views,
            top_viewed_projects=top_projects,
            database_status="SQLite WAL Connected (High Performance)",
            uptime_seconds=uptime
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to aggregate stats: {str(e)}"
        )

# -------------------------------------------------------------
# 4. Root Endpoint
# -------------------------------------------------------------
@app.get("/", tags=["Root"])
def root():
    return {
        "service": "Bala Subbramanian I — Full-Stack Portfolio Backend",
        "status": "Online",
        "documentation": "/docs",
        "api_endpoints": [
            "/api/health",
            "/api/contact",
            "/api/contact/messages",
            "/api/analytics/event",
            "/api/analytics/stats"
        ]
    }
