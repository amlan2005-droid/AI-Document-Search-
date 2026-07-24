import fitz
from pathlib import Path


def extract_text(pdf_path: str) -> str:

    pdf_file = Path(pdf_path)

    if not pdf_file.exists():
        raise FileNotFoundError(
            f"PDF not found: {pdf_path}"
        )

    text = ""

    with fitz.open(pdf_path) as doc:

        for page in doc:
            page_text = page.get_text()
            if isinstance(page_text, str):
                text += page_text
                text += "\n"

    return text.strip()