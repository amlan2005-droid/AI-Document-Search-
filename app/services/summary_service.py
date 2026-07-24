import time
from google import genai
from app.core.config import settings

client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)

MAX_CHUNKS = 15


def generate_summary(text_or_chunks) -> str:
    if settings.BYPASS_GEMINI:
        return """Executive Summary:
This is a mock executive summary for development/testing when BYPASS_GEMINI is enabled.

Key Points:
- Mock point 1: Document details are extracted.
- Mock point 2: Bypassing Gemini is active.
- Mock point 3: Dev server is running on localhost.

Important Dates:
- June 20, 2026

Required Actions:
- Review the mock details and verify UI components."""

    if isinstance(text_or_chunks, list):
        document_text = "\n".join(
            text_or_chunks[:MAX_CHUNKS]
        )
    else:
        document_text = text_or_chunks

    prompt = f"""
Summarize this document.

Return:

1. Executive Summary
2. Key Points (5 bullets)
3. Important Dates
4. Required Actions

Keep the response concise.

Document:
{document_text}
"""

    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt
            )

            if response.text is None:
                raise ValueError("Empty response")

            return response.text

        except Exception as e:
            if "503" in str(e):
                time.sleep(3)
                continue
            raise

    return "Summary service is temporarily unavailable."