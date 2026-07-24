from .base_agent import BaseAgent

from app.schemas.entity import EntityResponse
from app.services.gemini_client import GeminiClient
from app.core.config import settings


gemini = GeminiClient()


class EntityAgent(BaseAgent):

    def run(self, text: str):
        if settings.BYPASS_GEMINI:
            return EntityResponse(
                organization="Mock Corporation",
                people=["Jane Doe", "John Smith"],
                emails=["jane.doe@mockcorp.com"],
                phone_numbers=["+1-555-0199"],
                dates=["June 20, 2026"],
                locations=["New York, NY"],
                websites=["https://mockcorp.com"]
            ).model_dump()

        prompt = f"""
You are an AI Entity Extraction Agent.

Analyze the following document and extract the important entities.

Return ONLY JSON.

Required JSON format:

{{
    "organization": "",
    "people": [],
    "emails": [],
    "phone_numbers": [],
    "dates": [],
    "locations": [],
    "websites": []
}}

Rules:

- organization → company, university, publisher, government department, hospital, etc.
- people → names of persons only.
- emails → all email addresses.
- phone_numbers → all phone numbers.
- dates → important dates only.
- locations → cities, states, countries, addresses.
- websites → URLs or websites.

If any field is not found, return an empty string or empty list.

Document:

{text}
"""

        try:

            response = gemini.generate(
                prompt=prompt,
                response_schema=EntityResponse,
                response_mime_type="application/json"
            )

            result = EntityResponse.model_validate_json(
                response
            ).model_dump()

            print("\n========== ENTITY AGENT ==========")
            print(result)
            print("==================================\n")

            return result

        except Exception as e:

            print(f"EntityAgent Error: {e}")

            return EntityResponse(
                organization="Unknown",
                people=[],
                emails=[],
                phone_numbers=[],
                dates=[],
                locations=[],
                websites=[]
            ).model_dump()