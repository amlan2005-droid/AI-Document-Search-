from fastapi import APIRouter, HTTPException

from app.agents.orchestrator import Orchestrator
from app.services.vector_service import get_latest_document_chunks

router = APIRouter()


@router.post("/analyze")
def analyze_document():

    chunks = get_latest_document_chunks()

    if not chunks:
        return {
            "status": "error",
            "message": "No uploaded document found."
        }

    text = "\n".join(chunks)

    orchestrator = Orchestrator()

    try:
        result = orchestrator.run(text)
        return result
    except Exception as e:
        err_msg = str(e)
        status_code = 500
        if "429" in err_msg or "quota" in err_msg.lower() or "RESOURCE_EXHAUSTED" in err_msg:
            status_code = 429
            err_msg = "Gemini API daily request quota has been reached. Please try again later."
        raise HTTPException(status_code=status_code, detail=err_msg)