import json
from .base_agent import BaseAgent
from app.schemas.decision import DecisionResponse
from app.services.gemini_client import GeminiClient
from app.core.config import settings

gemini = GeminiClient()


class DecisionAgent(BaseAgent):

    def run(self, classification: dict, summary: dict, entities: dict, actions: dict, recommendation: dict) -> dict:
        """
        Evaluate and output a structured decision response based on document components.
        """
        if settings.BYPASS_GEMINI:
            return DecisionResponse(
                priority="High",
                eligibility="CS/IT streams, 2026 Batch",
                risk="Low",
                next_steps=[
                    "Submit registration form on the portal",
                    "Prepare resume matching the job description"
                ],
                reasoning="The document is a high-priority placement notice for Software Engineers with key actions required soon."
            ).model_dump()

        prompt = f"""
You are an AI Decision Agent.

You are NOT reading the original document.
You are given outputs from several AI agents.
Use them to make a final decision.

Inputs:
- Classification: {json.dumps(classification, indent=2)}
- Summary: {json.dumps(summary, indent=2)}
- Entities: {json.dumps(entities, indent=2)}
- Actions: {json.dumps(actions, indent=2)}
- Recommendation: {json.dumps(recommendation, indent=2)}

Produce:
- Priority (e.g. High, Medium, Low)
- Eligibility (Criteria or conditions evaluated from inputs)
- Risk (e.g. High, Medium, Low)
- Next Steps (Actionable next steps)
- Reasoning (Reasoning behind your decisions based on the inputs)

Return ONLY JSON.
"""

        try:
            response = gemini.generate(
                prompt=prompt,
                response_schema=DecisionResponse,
                response_mime_type="application/json"
            )

            result = DecisionResponse.model_validate_json(
                response
            ).model_dump()

            return result

        except Exception as e:
            print(f"DecisionAgent Error: {e}")
            return DecisionResponse(
                priority="Low",
                eligibility="Unknown",
                risk="Low",
                next_steps=[],
                reasoning=f"Error running DecisionAgent: {str(e)}"
            ).model_dump()


decision = DecisionAgent()