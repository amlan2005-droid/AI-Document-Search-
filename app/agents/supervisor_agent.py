class SupervisorAgent:

    WORKFLOWS = {
        "Placement Notice": [
            "summary",
            "entity",
            "action",
            "recommendation"
        ],

        "Research Paper": [
            "summary",
            "entity",
            "chat"
        ],

        "Resume": [
            "summary",
            "entity",
            "recommendation"
        ],

        "Job Description": [
            "summary",
            "entity",
            "recommendation"
        ],

        "Medical Report": [
            "summary",
            "entity"
        ],

        "Other": [
            "summary"
        ]
    }

    def decide(self, document_type: str):

        return self.WORKFLOWS.get(
            document_type,
            self.WORKFLOWS["Other"]
        )