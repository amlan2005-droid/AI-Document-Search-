from pydantic import BaseModel, Field


class DecisionResponse(BaseModel):

    priority: str = Field(default="Low")

    eligibility: str = Field(default="Unknown")

    risk: str = Field(default="Low")

    next_steps: list[str] = Field(default_factory=list)

    reasoning: str = ""