import time
import json
from typing import Any, Optional

from pydantic import BaseModel, Field

from app.core.config import settings
from app.services.gemini_client import client

print("BYPASS_GEMINI =", settings.BYPASS_GEMINI)



# -------------------------
# Pydantic Models
# -------------------------

class EligibilityCriteria(BaseModel):
    year_of_passing: str = "Not Mentioned"
    nationality: str = "Not Mentioned"
    minimum_age: Optional[int] = None
    backlogs_allowed: Optional[bool] = None
    streams: list[str] = []


class SalaryDetails(BaseModel):
    internship_stipend: str = "Not Mentioned"
    ppo_package: str = "Not Mentioned"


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


# -------------------------
# Main Analysis Function
# -------------------------

def analyze_document(chunks: list[str]) -> dict[str, Any]:
    """
    Analyze a document and return structured insights.
    """
    if settings.BYPASS_GEMINI:
        print("BYPASS_GEMINI is enabled. Returning mock document analysis.")
        return {
            "document_type": "Placement Notice",
            "company_name": "Demo Corp",
            "role": "Software Engineer",
            "job_location": "Remote",
            "summary": "Demo summary: This is a placeholder analysis because BYPASS_GEMINI is enabled.",
            "actions": [
                "Join WhatsApp group",
                "Attend workshop"
            ],
            "important_dates": [
                "20 Jun 2026"
            ],
            "required_skills": [
                "Python",
                "RAG",
                "LLMs"
            ],
            "eligibility": {
                "year_of_passing": "2026",
                "nationality": "Indian",
                "minimum_age": 21,
                "backlogs_allowed": False,
                "streams": ["CS", "IT"]
            },
            "salary": {
                "internship_stipend": "50,000 INR/month",
                "ppo_package": "12 LPA"
            },
            "key_insights": ["Demo key insights"],
            "urgency": "High",
        }

    text = "\n".join(chunks[:30])

    prompt = f"""
Analyze this document.

Return ONLY valid JSON.

{{
  "document_type": "",
  "company_name": "",
  "role": "",
  "job_location": "",

  "summary": "",

  "actions": [],

  "important_dates": [],

  "required_skills": [],

  "eligibility": {{
      "year_of_passing": "",
      "nationality": "",
      "minimum_age": null,
      "backlogs_allowed": null,
      "streams": []
  }},

  "salary": {{
      "internship_stipend": "",
      "ppo_package": ""
  }},

  "key_insights": [],

  "urgency": ""
}}

Document:
{text}
"""

    data = {}
    
    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt,
                config={
                    "response_mime_type": "application/json",
                    "response_schema": DocumentAnalysis,
                },
            )
    
            response_text = response.text
            if response_text is None:
                raise ValueError("Empty response received from Gemini")
    
            data = json.loads(response_text)
            return data
    
        except Exception as e:
            error = str(e)
            print(f"Gemini Attempt {attempt + 1}: {error}")
    
            # Retry only for 503 errors
            if "503" in error and attempt < 2:
                print("Gemini server busy. Retrying in 5 seconds...")
                time.sleep(5)
                continue
    
            if "503" in error:
                summary = (
                    "AI analysis is temporarily unavailable because "
                    "Gemini is experiencing high demand. Please try again shortly."
                )
                error_code = "SERVER_BUSY"
    
            elif "429" in error:
                summary = (
                    "Daily AI quota has been reached. Please try again later."
                )
                error_code = "QUOTA_EXCEEDED"
    
            else:
                summary = "AI analysis temporarily unavailable."
                error_code = "UNKNOWN_ERROR"
    
            return {
                "document_type": "Unknown",
                "company_name": "Not Mentioned",
                "role": "Not Mentioned",
                "job_location": "Not Mentioned",
                "summary": summary,
                "actions": [],
                "important_dates": [],
                "required_skills": [],
                "eligibility": {
                    "year_of_passing": "Not Mentioned",
                    "nationality": "Not Mentioned",
                    "minimum_age": None,
                    "backlogs_allowed": None,
                    "streams": []
                },
                "salary": {
                    "internship_stipend": "Not Mentioned",
                    "ppo_package": "Not Mentioned"
                },
                "key_insights": [],
                "urgency": "Unknown",
                "error": error_code
            }
            
    # Fallback in case loop exits normally (unreachable but required by static analysis)
    return {
        "document_type": "Unknown",
        "company_name": "Not Mentioned",
        "role": "Not Mentioned",
        "job_location": "Not Mentioned",
        "summary": "AI analysis temporarily unavailable.",
        "actions": [],
        "important_dates": [],
        "required_skills": [],
        "eligibility": {
            "year_of_passing": "Not Mentioned",
            "nationality": "Not Mentioned",
            "minimum_age": None,
            "backlogs_allowed": None,
            "streams": []
        },
        "salary": {
            "internship_stipend": "Not Mentioned",
            "ppo_package": "Not Mentioned"
        },
        "key_insights": [],
        "urgency": "Unknown",
        "error": "UNKNOWN_ERROR"
    }