from fastapi import APIRouter, HTTPException

from app.services.analysis_service import analyze_document
from app.services.document_repository import DocumentRepository

router = APIRouter()


def load_chunks() -> list[str]:
    repository = DocumentRepository()
    latest_doc = repository.get_latest_document()
    if not latest_doc:
        print("No document found in database")
        return []
    chunks = repository.get_chunks(latest_doc["id"])
    print(f"Loaded {len(chunks)} chunks from database")
    return chunks


@router.post("/action")
async def get_action():

    chunks = load_chunks()

    if not chunks:
        return {
            "status": "error",
            "message": "No document found. Upload a PDF first."
        }

    try:
        analysis = analyze_document(chunks)
    except Exception as e:
        err_msg = str(e)
        status_code = 500
        if "429" in err_msg or "RESOURCE_EXHAUSTED" in err_msg:
            status_code = 429
        raise HTTPException(status_code=status_code, detail=err_msg)

    document_type = analysis.get("document_type", "Other")

    if document_type == "Research Paper":
        return {
            "status": "success",
            "document_type": document_type,
            "message": "Research papers usually do not contain user action items."
        }

    action = analysis.get("actions", [])

    return {
        "status": "success",
        "document_type": document_type,
        "action": action
    }