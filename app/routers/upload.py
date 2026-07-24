from fastapi import APIRouter, UploadFile, File, HTTPException

from app.pipelines.ingestion_pipeline import process_pdf

router = APIRouter(tags=["Documents"])


@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    try:
        result = await process_pdf(file)

        return {
            "status": "success",
            "message": "PDF processed successfully",
            "data": result
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )