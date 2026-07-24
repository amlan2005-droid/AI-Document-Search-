from fastapi import APIRouter, HTTPException

from app.services.analysis_service import analyze_document
from app.services.vector_service import get_latest_document_chunks

router = APIRouter()


@router.post("/document-insights")
async def document_insights():

    chunks = get_latest_document_chunks()

    if not chunks:
        raise HTTPException(
            status_code=400,
            detail="No document uploaded"
        )

    try:
        analysis = analyze_document(chunks)
    except Exception as e:
        err_msg = str(e)
        status_code = 500
        if "429" in err_msg or "RESOURCE_EXHAUSTED" in err_msg:
            status_code = 429
        raise HTTPException(status_code=status_code, detail=err_msg)

    return {
        "status": "success",
        **analysis
    }