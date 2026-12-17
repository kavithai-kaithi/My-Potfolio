import sqlite3
import os
from contextlib import contextmanager
from datetime import datetime

# Database path (supports Render Disk via DATABASE_PATH env var, defaults to backend/portfolio.db)
DB_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.getenv("DATABASE_PATH", os.path.join(DB_DIR, "portfolio.db"))

# Ensure parent directory exists if DATABASE_PATH points to a mounted volume
os.makedirs(os.path.dirname(os.path.abspath(DB_PATH)), exist_ok=True)

def init_db():
    """Initialize the SQLite database with high-performance WAL mode and schema."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    # Enable Write-Ahead Logging (WAL) for concurrency and durability
    cursor.execute("PRAGMA journal_mode = WAL;")
    cursor.execute("PRAGMA foreign_keys = ON;")
    cursor.execute("PRAGMA synchronous = NORMAL;")

    # 1. Contact Inquiries Table (Stores recruiter messages)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT DEFAULT 'Portfolio Inquiry',
        message TEXT NOT NULL,
        ip_address TEXT,
        user_agent TEXT,
        is_read INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 2. Analytics Events Table (Tracks real page views, resume downloads, case study reads)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS analytics_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_type TEXT NOT NULL,
        event_label TEXT,
        metadata TEXT,
        ip_hash TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 3. Project Metrics Summary Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS project_views (
        project_id TEXT PRIMARY KEY,
        view_count INTEGER DEFAULT 0,
        last_viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Indices for high-frequency queries
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_messages_created ON contact_messages(created_at);")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_analytics_type ON analytics_events(event_type);")

    conn.commit()
    conn.close()
    return True

@contextmanager
def get_db():
    """Context manager for safe database connections and transactions."""
    conn = sqlite3.connect(DB_PATH, timeout=10.0)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

def check_db_health() -> bool:
    """Verify database connection responsiveness."""
    try:
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT 1;")
            result = cursor.fetchone()
            return result[0] == 1
    except Exception:
        return False
