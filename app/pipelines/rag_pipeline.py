import asyncio
from app.services.retrieval_service import retrieve_context
from app.services.llm_service import generate_answer

async def ask_question(question: str) -> str:
    """
    Retrieves context for the given question and generates a response using the LLM.
    """
    # Retrieve matching chunks in a thread pool
    context_items = await asyncio.to_thread(retrieve_context, question)
    
    if not context_items:
        return "I could not find any relevant context in the uploaded documents to answer your question."

    # Format the chunks into a unified context string
    context_str = "\n\n".join([f"- {item['text']} (from {item['filename']})" for item in context_items])

    try:
        # Generate answer using LLM in a thread pool
        answer = await asyncio.to_thread(generate_answer, question, context_str)
        return answer
    except Exception as e:
        # Graceful fallback when Ollama is not running/available
        return (
            "[Warning: Ollama connection failed. Make sure Ollama is installed, running and has the 'llama3' model loaded.]\n\n"
            f"Here are the most relevant retrieved context chunks:\n{context_str}"
        )
