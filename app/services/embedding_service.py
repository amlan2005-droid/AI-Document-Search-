from sentence_transformers import SentenceTransformer
import numpy as np

_model = None

def get_model() -> SentenceTransformer:
    global _model
    if _model is None:
        try:
            _model = SentenceTransformer(
                "sentence-transformers/all-MiniLM-L6-v2",
                local_files_only=True
            )
        except Exception:
            _model = SentenceTransformer(
                "sentence-transformers/all-MiniLM-L6-v2"
            )
    return _model


def create_embeddings(chunks: list[str]) -> np.ndarray:
    """
    Generate embeddings for document chunks.
    """
    model = get_model()
    embeddings = model.encode(
        chunks,
        convert_to_numpy=True
    )

    return embeddings.astype("float32")


def create_query_embedding(question: str) -> np.ndarray:
    """
    Generate embedding for user query.
    """
    model = get_model()
    embedding = model.encode(
        question,
        convert_to_numpy=True
    )

    return embedding.astype("float32")


def get_embedding_dimension() -> int:
    """
    Returns embedding dimension.
    """
    model = get_model()
    dim = model.get_embedding_dimension()
    return dim if dim is not None else 384