from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services.database import init_db

init_db()
from app.routers.upload import router as upload_router
from app.routers.chat import router as chat_router
from app.routers.summary import router as summary_router
from app.routers.action import router as action_router
from app.schemas.chat import ChatRequest, ChatResponse
from app.services.chat_service import chat_with_document
from app.routers.classifier import router as classifier_router
from app.routers.document_insights import (
    router as insights_router
)
from app.routers.analyze import router as analyze_router
from app.routers.agents import router as agents_router
app = FastAPI(
    title="AI Document Search API",
    description="RAG-based document search system",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Documents
app.include_router(
    upload_router,
    prefix="/api",
    tags=["Documents"]
)

# Chat / RAG
app.include_router(
    chat_router,
    prefix="/api",
    tags=["Chat"]
)

# Summary
app.include_router(
    summary_router,
    prefix="/api",
    tags=["Summary"]
)

# Action Items
app.include_router(
    action_router,
    prefix="/api",
    tags=["Action"]
)
app.include_router(
    insights_router,
    prefix="/api",
    tags=["Document Intelligence"]
)
app.include_router(
    classifier_router,
    prefix="/api",
    tags=["Classifier"]
)
app.include_router(
    analyze_router,
    prefix="/api",
    tags=["Analysis"]
)

app.include_router(
    agents_router,
    prefix="/api"
)
@app.get("/")
def root():
    return {
        "message": "AI Document Search API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }

@app.post("/api/ask", response_model=ChatResponse)
async def ask(request: ChatRequest):

    answer = chat_with_document(request.question)

    return ChatResponse(answer=answer)