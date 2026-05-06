from fastapi import APIRouter
from datetime import datetime, timezone
from app.config import settings

router = APIRouter()


@router.get("/health")
def health_check():
    return {
        "success": True,
        "service": settings.app_name,
        "status": "healthy",
        "environment": settings.app_env,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }