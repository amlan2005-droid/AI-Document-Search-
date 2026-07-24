import os
import pickle
import faiss
import numpy as np
from app.core.config import settings
from app.services.document_repository import DocumentRepository

def create_index(dimension):
    return faiss.IndexFlatL2(dimension)

def search(index, query_vector, k=5):
    distances, indices = index.search(
        np.array([query_vector]),
        k
    )
    return indices

def search_vectors(query_vector, k=5):
    index_path = settings.VECTOR_STORE_DIR / settings.FAISS_INDEX_FILE
    if not index_path.exists():
        return np.array([[]])
    
    index = faiss.read_index(str(index_path))
    return search(index, query_vector, k)

def add_to_index(
    embeddings: np.ndarray,
    chunk_texts: list[str],
    filename: str
):
    """
    Adds a newly uploaded document to FAISS and SQLite.

    Existing documents are preserved.
    """

    index_path = settings.VECTOR_STORE_DIR / settings.FAISS_INDEX_FILE

    settings.VECTOR_STORE_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    dimension = embeddings.shape[1]

    # ----------------------------
    # Load existing index
    # ----------------------------

    if index_path.exists():

        index = faiss.read_index(
            str(index_path)
        )

    else:

        index = create_index(
            dimension
        )

    # ----------------------------
    # Current vector count
    # ----------------------------

    start_vector_id = index.ntotal

    # ----------------------------
    # Add new vectors
    # ----------------------------

    index.add(
        embeddings
    )

    # ----------------------------
    # Save updated index
    # ----------------------------

    faiss.write_index(
        index,
        str(index_path)
    )

    # ----------------------------
    # Save document
    # ----------------------------

    repository = DocumentRepository()

    document_id = repository.save_document(
        filename=filename,
        embedding_count=len(chunk_texts)
    )

    # ----------------------------
    # Save chunks
    # ----------------------------

    repository.save_chunks(
        document_id=document_id,
        chunks=chunk_texts
    )


def get_latest_document_chunks() -> list[str]:
    """
    Retrieves chunks of the latest uploaded document from the database.
    """
    repository = DocumentRepository()
    latest_doc = repository.get_latest_document()
    if not latest_doc:
        return []
    return repository.get_document_chunks(latest_doc["id"])