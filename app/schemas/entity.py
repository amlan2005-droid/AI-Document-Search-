from pydantic import BaseModel, Field


class EntityResponse(BaseModel):

    organization: str = Field(default="Unknown")

    people: list[str] = Field(default_factory=list)

    emails: list[str] = Field(default_factory=list)

    phone_numbers: list[str] = Field(default_factory=list)

    dates: list[str] = Field(default_factory=list)

    locations: list[str] = Field(default_factory=list)

    websites: list[str] = Field(default_factory=list)