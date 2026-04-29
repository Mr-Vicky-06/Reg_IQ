import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import health, draft

# Import environment variables if running locally without docker
from dotenv import load_dotenv
load_dotenv()

app = FastAPI(
    title="RegIQ AI Service", 
    version="1.0.0",
    description="AI engine for regulatory drafting, compliance checking, and predicting HAQs."
)

# Setup CORS for the frontend and backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        os.getenv("BACKEND_URL", "http://localhost:3001"), 
        os.getenv("FRONTEND_URL", "http://localhost:5173")
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health.router, prefix="/health", tags=["Health"])
app.include_router(draft.router, prefix="/draft", tags=["Draft"])

# Provide a root endpoint
@app.get("/")
def read_root():
    return {"message": "Welcome to RegIQ AI Service"}

if __name__ == "__main__":
    import uvicorn
    # Allow running directly via python main.py for development
    port = int(os.getenv("PORT_AI", 8001))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=True)
