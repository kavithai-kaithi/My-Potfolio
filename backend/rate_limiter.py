import time
from collections import defaultdict
from typing import Dict, List

class SlidingWindowRateLimiter:
    """In-memory sliding window rate limiter for spam prevention."""
    def __init__(self, max_requests: int = 5, window_seconds: int = 600):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.requests: Dict[str, List[float]] = defaultdict(list)

    def is_allowed(self, identifier: str) -> bool:
        now = time.time()
        window_start = now - self.window_seconds

        # Clean timestamps older than the sliding window
        self.requests[identifier] = [t for t in self.requests[identifier] if t > window_start]

        if len(self.requests[identifier]) >= self.max_requests:
            return False

        self.requests[identifier].append(now)
        return True

# Rate limiters for different sensitivity tiers
contact_limiter = SlidingWindowRateLimiter(max_requests=5, window_seconds=600) # 5 messages per 10 mins
analytics_limiter = SlidingWindowRateLimiter(max_requests=60, window_seconds=60) # 60 telemetry pings per minute
