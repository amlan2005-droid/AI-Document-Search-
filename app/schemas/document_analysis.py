from typing import Any, Optional
from pydantic import BaseModel

class EligibilityCriteria(BaseModel):
    ...

class SalaryDetails(BaseModel):
    ...

class Section(BaseModel):
    title: str
    type: str
    content: Any

class DocumentAnalysis(BaseModel):
    document_type: str
    company_name: str = "Not Mentioned"
    role: str = "Not Mentioned"
    job_location: str = "Not Mentioned"

    summary: str

    actions: list[str]

    important_dates: list[str]

    required_skills: list[str]

    eligibility: EligibilityCriteria

    salary: SalaryDetails

    key_insights: list[str]

    urgency: str

    sections: list[Section] = []