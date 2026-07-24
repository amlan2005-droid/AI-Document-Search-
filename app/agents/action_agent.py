from .base_agent import BaseAgent

from app.schemas.action import ActionResponse
from app.services.gemini_client import GeminiClient
from app.core.config import settings


gemini = GeminiClient()


class ActionAgent(BaseAgent):

    def run(self, text: str):
        if settings.BYPASS_GEMINI:
            return ActionResponse(
                actions=[
                    "Register for the upcoming drive",
                    "Submit documents to the coordinator"
                ],
                deadlines=[
                    "25 Jun 2026",
                    "30 Jun 2026"
                ]
            ).model_dump()

        # Debug: check what document is actually reaching the Action Agent
        print("\n========== ACTION AGENT INPUT ==========")
        print(text[:1000])
        print("========================================\n")

        prompt = f"""
You are an AI Action Extraction Agent.

Read the document carefully.

Extract ONLY:

1. Action Items
2. Deadlines

Return JSON in this format:

{{
    "actions": [
        "..."
    ],
    "deadlines": [
        "..."
    ]
}}

Document:

{text}
"""

        try:

            response = gemini.generate(
                prompt=prompt,
                response_schema=ActionResponse,
                response_mime_type="application/json"
            )

            result = ActionResponse.model_validate_json(
                response
            ).model_dump()

            # Debug: print Gemini output
            print("\n========== ACTION AGENT OUTPUT ==========")
            print(result)
            print("=========================================\n")

            return result

        except Exception as e:

            print(f"\nActionAgent Error: {e}\n")

            return ActionResponse(
                actions=[],
                deadlines=[]
            ).model_dump()