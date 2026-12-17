/**
 * Production API Client for Bala's Full-Stack Portfolio
 * Interfaces with Python FastAPI Backend & SQLite Database
 */

const ENV_API = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api`
  : '';
const API_BASE = ENV_API || '/api';

/**
 * Submit contact inquiry directly to Python FastAPI & SQLite database
 */
export async function submitContactInquiry(formData) {
  try {
    const response = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject ? formData.subject.trim() : 'Portfolio Inquiry',
        message: formData.message.trim(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Failed to submit inquiry to server.');
    }

    return {
      success: true,
      inquiryId: data.inquiry_id,
      message: data.message,
      receivedAt: data.received_at,
    };
  } catch (error) {
    console.warn('[API] Contact submission error:', error.message);
    throw error;
  }
}

/**
 * Log engagement analytics (page view, resume download, project case study view)
 */
export async function trackAnalyticsEvent(eventType, eventLabel = null, metadata = {}) {
  try {
    const response = await fetch(`${API_BASE}/analytics/event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        event_type: eventType,
        event_label: eventLabel,
        metadata: metadata,
      }),
    });
    return response.ok;
  } catch (err) {
    // Analytics failures are non-blocking
    return false;
  }
}

/**
 * Fetch verified backend health & SQLite database status
 */
export async function checkBackendHealth() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const response = await fetch(`${API_BASE}/health`, {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      return {
        online: true,
        databaseConnected: data.database_connected,
        version: data.version,
        serverTime: data.server_time,
      };
    }
    return { online: false, databaseConnected: false };
  } catch (err) {
    return { online: false, databaseConnected: false };
  }
}

/**
 * Fetch live system telemetry (total inquiries, resume downloads, top projects)
 */
export async function getLiveSystemStats() {
  try {
    const response = await fetch(`${API_BASE}/analytics/stats`);
    if (response.ok) {
      return await response.json();
    }
    return null;
  } catch (err) {
    return null;
  }
}

/**
 * Fetch stored contact inquiries (for Admin / Recruiter inspection)
 */
export async function fetchStoredInquiries(limit = 20) {
  try {
    const response = await fetch(`${API_BASE}/contact/messages?limit=${limit}`);
    if (response.ok) {
      return await response.json();
    }
    return [];
  } catch (err) {
    return [];
  }
}
