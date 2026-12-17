from pydantic import BaseModel, Field, field_validator
from typing import Optional, Dict, Any, List
from datetime import datetime
import re

class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, description="Full name of recruiter or visitor")
    email: str = Field(..., min_length=5, max_length=254, description="Contact email address")
    subject: Optional[str] = Field("Portfolio Inquiry", max_length=150, description="Inquiry subject line")
    message: str = Field(..., min_length=5, max_length=5000, description="Detailed message or role description")

    @field_validator("email")
    @classmethod
    def validate_email_format(cls, v: str) -> str:
        clean = v.strip().lower()
        email_regex = r"^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$"
        if not re.match(email_regex, clean):
            raise ValueError("Invalid email address format.")
        return clean

    @field_validator("name", "message")
    @classmethod
    def sanitize_strings(cls, v: str) -> str:
        clean = v.strip()
        if not clean:
            raise ValueError("Field cannot be empty or pure whitespace.")
        return clean

class ContactMessageResponse(BaseModel):
    id: int
    name: str
    email: str
    subject: str
    message: str
    is_read: bool
    created_at: str

class ContactSubmissionResult(BaseModel):
    success: bool
    message: str
    inquiry_id: int
    received_at: str

class AnalyticsEventCreate(BaseModel):
    event_type: str = Field(..., min_length=2, max_length=50) # resume_download, project_view, page_view
    event_label: Optional[str] = Field(None, max_length=150) # project title, section id
    metadata: Optional[Dict[str, Any]] = None

class SystemStatsResponse(BaseModel):
    total_messages: int
    unread_messages: int
    resume_downloads: int
    total_page_views: int
    top_viewed_projects: List[Dict[str, Any]]
    database_status: str
    uptime_seconds: float

class HealthCheckResponse(BaseModel):
    status: str
    timestamp: str
    version: str
    environment: str
    database_connected: bool
    server_time: str
