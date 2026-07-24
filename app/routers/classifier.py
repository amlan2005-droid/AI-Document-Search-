from fastapi import APIRouter
from app.agents.classifier_agent import ClassifierAgent
from app.services.vector_service import get_latest_document_chunks

router = APIRouter()

@router.get("/classify")
def classify():
    chunks = get_latest_document_chunks()
    text = "\n".join(chunks)
    agent = ClassifierAgent()
    return agent.run(text)