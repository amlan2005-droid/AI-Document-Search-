from google import genai
from app.core.config import settings

client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)


def classify_document(chunks: list[str]) -> str:

    document_text = "\n".join(
        chunks[:5]   # first few chunks are usually enough
    )

    prompt = f"""
Classify the following document into EXACTLY ONE category.

Categories:
- Resume
- Job Description
- Offer Letter
- Placement Notice
- Research Paper
- Government Notice
- Legal Document
- Other

Return ONLY the category name.

Document:
{document_text}
"""

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return response.text.strip()

    except Exception as e:
        print(f"Classification Error: {e}")