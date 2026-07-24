from fastapi import APIRouter
from app.schemas.summary import SummaryRequest
from app.services.summary_service import generate_summary

router = APIRouter()


from app.core.config import settings
from app.services.pdf_service import extract_text

def load_document_text(filename: str) -> str:
    pdf_path = settings.UPLOAD_DIR / filename
    return extract_text(str(pdf_path))

@router.post("/summary")
async def summarize_document(
    request: SummaryRequest
):

    # load document text
    # for now read from storage

    text = load_document_text(
        request.filename
    )

    summary = generate_summary(text)

    return {
        "status": "success",
        "summary": summary
    }