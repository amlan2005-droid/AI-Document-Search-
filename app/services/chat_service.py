from app.services.retrieval_service import retrieve_context
from app.services.llm_service import generate_answer
import logging

logger = logging.getLogger(__name__)

def chat_with_document(question: str) -> str:
    """
    Synchronously retrieves context and generates an answer using the LLM.
    """
    logger.info("Retrieving context...")
    context_items = retrieve_context(question)
    
    if not context_items:
        logger.info("Retrieved 0 chunks")
        return "I could not find any relevant context in the uploaded documents to answer your question."

    logger.info(f"Retrieved {len(context_items)} chunks")
    context_str = "\n\n".join([f"- {item['text']} (from {item['filename']})" for item in context_items])

    try:
        return generate_answer(question, context_str)
    except ConnectionError:
        logger.error("LLM connection failed", exc_info=True)
        return "LLM server is not available."
    except TimeoutError:
        logger.error("LLM request timed out", exc_info=True)
        return "LLM took too long."
    except Exception as e:
        logger.error("LLM query failed due to unexpected error", exc_info=True)
        error_msg = str(e)
        if "429" in error_msg or "quota" in error_msg.lower() or "RESOURCE_EXHAUSTED" in error_msg:
            return "Gemini API daily request quota has been reached (limit: 20 requests/day on the free tier). Please try again later."
        return f"Error communicating with Gemini: {error_msg}"
