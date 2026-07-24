from transformers.models.efficientloftr import image_processing_efficientloftr
from app.services.document_repository import DocumentRepository
from app.services.vector_service import search_vectors
from app.services.embedding_service import create_query_embedding


class MemoryManager:

    def __init__(self):

        self.repository = DocumentRepository()

    # ----------------------------------
    # Document Operations
    # ----------------------------------

    def get_latest_document(self):
        return self.repository.get_latest_document()

    def list_documents(self):
        return self.repository.list_documents()

    def get_document(
        self,
        document_id: int
    ):
        return self.repository.get_document(document_id)

    def delete_document(
        self,
        document_id: int
    ):
        self.repository.delete_document(document_id)

    # ----------------------------------
    # Chunk Operations
    # ----------------------------------

    def get_document_chunks(
        self,
        document_id: int
    ):
        return self.repository.get_document_chunks(document_id)

    # ----------------------------------
    # Semantic Search
    # ----------------------------------

    def semantic_search(
        self,
        query: str,
        top_k: int = 5
    ):

        query_embedding = create_query_embedding(query)

        indices = search_vectors(
            query_embedding,
            top_k
        )

        if indices.size == 0:
            return []

        valid_indices = [
            idx
            for idx in indices[0].tolist()
            if idx >= 0
        ]

        if not valid_indices:
            return []

        return self.repository.get_chunks_by_indices(
            valid_indices
        )

    # ----------------------------------
    # AI Results
    # ----------------------------------

    def get_document_summary(
        self,
        document_id: int
    ):
        return self.repository.get_document_summary(
            document_id
        )

    def get_document_entities(
        self,
        document_id: int
    ):
        return self.repository.get_document_entities(
            document_id
        )

    def get_document_actions(
        self,
        document_id: int
    ):
        return self.repository.get_document_actions(
            document_id
        )

    def get_document_decision(
        self,
        document_id: int
    ):
        return self.repository.get_document_decision(
            document_id
        )