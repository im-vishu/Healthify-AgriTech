from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.health import router as health_router
from app.config import settings

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="ML prediction service for crop, fertilizer, and plant disease detection."
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)


@app.get("/")
def root():
    return {
        "success": True,
        "message": "Healthify AgriTech ML Service is running"
    }