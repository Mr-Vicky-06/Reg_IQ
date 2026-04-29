from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.models.schemas import DraftRequest
from app.pipelines.draft_pipeline import draft_pipeline

router = APIRouter()

@router.post("/generate")
async def generate_draft(request: DraftRequest):
    """
    Generates a draft for a specific eCTD section using RAG.
    Streams the response back to the client token by token.
    """
    # Convert Pydantic model to dict for the pipeline
    request_data = request.model_dump()
    
    # Return Server-Sent Events stream
    return StreamingResponse(
        draft_pipeline.generate_draft(request_data), 
        media_type="text/event-stream"
    )
