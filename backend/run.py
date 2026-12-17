import uvicorn
import os
import sys

if __name__ == "__main__":
    # Ensure current directory is in sys.path
    project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    if project_root not in sys.path:
        sys.path.insert(0, project_root)

    port = int(os.getenv("PORT", "8000"))
    is_prod = os.getenv("RENDER", "").lower() == "true"
    host = "0.0.0.0" if is_prod else "127.0.0.1"

    print("=" * 60)
    print("🚀 Starting Bala.dev Full-Stack Backend Server")
    print(f"📡 Host: http://{host}:{port}")
    print(f"📖 API Documentation: http://{host}:{port}/docs")
    print("=" * 60)

    uvicorn.run("backend.main:app", host=host, port=port, reload=not is_prod)
