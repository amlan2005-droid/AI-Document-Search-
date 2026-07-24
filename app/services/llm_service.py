from app.services.gemini_client import client
from app.core.config import settings



def generate_answer(question: str, context: str) -> str:
    if settings.BYPASS_GEMINI:
        return f"This is a mock answer from the LLM service for the question '{question}' because BYPASS_GEMINI is enabled."

    prompt = f"""
Use ONLY the provided context to answer.

If the answer is not present in the context, say:
'I could not find that information in the uploaded document.'

Context:
{context}

Question:
{question}

Answer:
"""

    response = client.models.generate_content(
        model=settings.GEMINI_MODEL,
        contents=prompt
    )

    return response.text or ""