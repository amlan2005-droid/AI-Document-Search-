import json

from app.services.gemini_client import client
from app.core.config import settings
from app.schemas.summary import SummaryResponse
from .base_agent import BaseAgent


MAX_CHUNKS = 15


class SummaryAgent(BaseAgent):

    def run(self, text_or_chunks):
        if settings.BYPASS_GEMINI:
            return SummaryResponse(
                summary="This is a mock summary of the document for development purposes.",
                key_points=[
                    "Mock key point 1: Document details are extracted.",
                    "Mock key point 2: Bypassing Gemini is active.",
                    "Mock key point 3: Dev server is running on localhost."
                ],
                word_count=42
            ).model_dump()

        if isinstance(text_or_chunks, list):
            document_text = "\n".join(
                text_or_chunks[:MAX_CHUNKS]
            )
        else:
            document_text = text_or_chunks

        prompt = f"""
You are an expert document summarizer.

Read the document carefully.

Return ONLY valid JSON.

{{
    "summary": "",
    "key_points": []
}}

Rules:
- Write a concise executive summary.
- Extract 5-8 important bullet points.
- Do NOT include markdown.
- Do NOT explain anything outside JSON.

Document:

{document_text}
"""

        try:

            response = client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt,
                config={
                    "response_mime_type": "application/json",
                    "response_schema": SummaryResponse,
                },
            )

            if response.text is None:
                raise ValueError("Empty response from Gemini.")

            return SummaryResponse.model_validate_json(
                response.text
            ).model_dump()

        except Exception as e:

            return SummaryResponse(
                summary=f"Summary generation failed: {str(e)}",
                key_points=[]
            ).model_dump()