from pydantic import BaseModel, Field


class ActionResponse(BaseModel):

    actions: list[str] = Field(
        default_factory=list,
        description="List of action items"
    )

    deadlines: list[str] = Field(
        default_factory=list,
        description="List of important dates or deadlines"
    )