from fastapi import APIRouter
from app.services.ollama_service import ollama_service

router = APIRouter()

@router.get("/")
async def get_health():
    """Returns the basic health status of the API and its connection to Ollama"""
    
    ollama_health = await ollama_service.health_check()
    
    status = "ok" if ollama_health.get("status") == "ok" and ollama_health.get("primary_available") else "degraded"
    
    return {
        "service": "RegIQ AI Service",
        "status": status,
        "ollama": ollama_health
    }
