from pydantic import BaseModel, Field


class SummaryRequest(BaseModel):
    filename: str = Field(
        ...,
        description="Name of the uploaded PDF document"
    )


class SummaryResponse(BaseModel):
    summary: str = Field(
        ...,
        description="Executive summary of the document"
    )

    key_points: list[str] = Field(
        default_factory=list,
        description="Important bullet points extracted from the document"
    )
class SummaryRequest(BaseModel):
    filename: str


class SummaryResponse(BaseModel):
    summary: str

    key_points: list[str] = Field(default_factory=list)

    word_count: int = 0