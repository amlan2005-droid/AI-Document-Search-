import json

from app.services.gemini_client import client
from app.schemas.classifier import DocumentClassification
from app.core.config import settings



class ClassifierAgent:

    def run(self, text: str):
        if settings.BYPASS_GEMINI:
            return {
                "document_type": "Placement Notice",
                "confidence": 0.95
            }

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