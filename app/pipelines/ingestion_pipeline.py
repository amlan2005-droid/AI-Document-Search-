import asyncio
from pathlib import Path
from fastapi import UploadFile

from app.core.config import settings
from app.services.pdf_service import extract_text
from app.services.chunk_service import split_text
from app.services.embedding_service import create_embeddings
from app.services.vector_service import add_to_index


async def save_uploaded_file(
    pdf_path: Path,
    file: UploadFile
):
    content = await file.read()

    def write_file():
        with open(pdf_path, "wb") as f:
            f.write(content)

    await asyncio.to_thread(write_file)


async def process_pdf(file: UploadFile):

    # Clean up previous uploads to keep only the latest document on disk
    if settings.UPLOAD_DIR.exists():
        for existing_file in settings.UPLOAD_DIR.iterdir():
            if existing_file.is_file():
                try:
                    existing_file.unlink()
                except Exception:
                    pass

    if file.filename is None:
        raise ValueError("Uploaded file has no filename.")

    pdf_path = settings.UPLOAD_DIR / file.filename

    await save_uploaded_file(
        pdf_path,
        file
    )

    if not pdf_path.exists():
        raise FileNotFoundError(
            f"File not found: {pdf_path}"
        )

    text = extract_text(str(pdf_path))

    chunks = split_text(text)

    if not chunks:
        raise ValueError(
            "No text chunks generated"
        )

    embeddings = create_embeddings(chunks)

    add_to_index(
        embeddings,
        chunks,
        file.filename
    )

    return {
        "filename": file.filename,
        "text_length": len(text),
        "chunk_count": len(chunks),
        "embedding_shape": list(
            embeddings.shape
        ),
        "first_chunk": chunks[0][:200]
    }
