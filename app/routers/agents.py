from fastapi import APIRouter

from app.agents.classifier_agent import ClassifierAgent
from app.agents.summary_agent import SummaryAgent
from app.agents.action_agent import ActionAgent
from app.agents.recommendation_agent import RecommendationAgent
from app.services.vector_service import get_latest_document_chunks

router = APIRouter(
    prefix="/agents",
    tags=["Developer API"]
)


def get_document():

    chunks = get_latest_document_chunks()

    return "\n".join(chunks)


@router.post("/classifier")
def classifier():

    return ClassifierAgent().run(
        get_document()
    )


@router.post("/summary")
def summary():

    return SummaryAgent().run(
        get_document()
    )


@router.post("/action")
def action():

    return ActionAgent().run(
        get_document()
    )


@router.post("/recommendation")
def recommendation():

    return RecommendationAgent().run(
        get_document()
    )