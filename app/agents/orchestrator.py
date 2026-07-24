from .classifier_agent import ClassifierAgent
from .summary_agent import SummaryAgent
from .chat_agent import ChatAgent
from .action_agent import ActionAgent
from .recommendation_agent import RecommendationAgent
from .entity_agent import EntityAgent
from .supervisor_agent import SupervisorAgent
from .decision_agent import DecisionAgent

class Orchestrator:

    WORKFLOWS = {
        "Placement Notice": [
            "summary",
            "action",
            "recommendation"
        ],
        "Research Paper": [
            "summary",
            "chat"
        ],
        "Resume": [
            "summary",
            "recommendation"
        ],
        "Job Description": [
            "summary",
            "recommendation"
        ],
        "Other": [
            "summary"
        ]
    }

    def __init__(self):
        self.classifier = ClassifierAgent()
        self.summary = SummaryAgent()
        self.chat = ChatAgent()
        self.action = ActionAgent()
        self.recommendation = RecommendationAgent()
        self.entity = EntityAgent()
        self.supervisor = SupervisorAgent()
        self.decision = DecisionAgent()

    def run(self, text: str):

        # Step 1: Classify document
        classification = self.classifier.run(text)

        document_type = str(classification.get("document_type", "Other"))

        workflow = self.supervisor.decide(document_type)

        result = {
            "classification": classification
        }

        for agent in workflow:
            if agent == "summary":
                result["summary"] = self.summary.run(text)

            elif agent == "entity":
                result["entities"] = self.entity.run(text)

            elif agent == "action":
                result["actions"] = self.action.run(text)

            elif agent == "recommendation":
                result["recommendation"] = self.recommendation.run(text)

            elif agent == "chat":
                chat_result = self.chat.run(text)
                result["chat"] = {
                    "enabled": True,
                    **chat_result
                }

        # Run decision agent using the collected outputs
        result["decision"] = self.decision.run(
            classification=classification,
            summary=result.get("summary", {}),
            entities=result.get("entities", {}),
            actions=result.get("actions", {}),
            recommendation=result.get("recommendation", {})
        )

        return result