from typing import Any
from google import genai
from google.genai import types
from app.core.config import settings

# Initialize the Gemini client using the settings API key
client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)

# Provide an alias in case gemini_client is imported directly
gemini_client = client

class GeminiClient:
    def __init__(self):
        self.client = client

    def generate(self, prompt: str, response_schema: Any = None, response_mime_type: str | None = None) -> str:
        config = types.GenerateContentConfig(
            response_mime_type=response_mime_type,
            response_schema=response_schema
        )

        response = self.client.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents=prompt,
            config=config
        )
        return response.text or ""

