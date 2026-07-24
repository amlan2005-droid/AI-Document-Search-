import json

from google import genai

from app.core.config import settings
from app.schemas.classifier import DocumentClassification

client = genai.Client(api_key=settings.GEMINI_API_KEY)


class ClassifierAgent:

    def run(self, text: str):

        prompt = f"""
You are a document classifier.

Classify the following document.

Return ONLY JSON.

{{
    "document_type": "",
    "confidence": 0.0
}}

Possible document types:

- Placement Notice
- Job Description
- Research Paper
- Resume
- Medical Report
- Legal Contract
- Invoice
- Meeting Notes
- Government Notice
- Other

Document:

{text}
"""

        response = client.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents=prompt,
            config={
                "response_mime_type": "application/json",
                "response_schema": DocumentClassification
            }
        )

        response_text = response.text
        if response_text is None:
            raise ValueError("No response text returned from Gemini API")
        return json.loads(response_text)