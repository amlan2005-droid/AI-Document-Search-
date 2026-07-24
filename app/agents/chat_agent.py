from .base_agent import BaseAgent


class ChatAgent(BaseAgent):

    def run(self, question: str, context: str = ""):

        return {
            "answer": ""
        }