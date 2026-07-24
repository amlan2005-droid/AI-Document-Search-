from app.memory.memory_manager import MemoryManager

memory = MemoryManager()


def retrieve_context(question: str, top_k: int = 5) -> list[dict]:
    """
    Retrieve the most relevant chunks for a user query.
    """

    return memory.semantic_search(
        query=question,
        top_k=top_k
    )