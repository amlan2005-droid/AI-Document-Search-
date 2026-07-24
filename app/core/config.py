from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path


class Settings(BaseSettings):
    # Project Info
    PROJECT_NAME: str = "AI Document Search"
    VERSION: str = "1.0.0"

    # Directories
    BASE_DIR: Path = Path(__file__).resolve().parent.parent.parent

    UPLOAD_DIR: Path = BASE_DIR / "uploads" / "pdfs"
    VECTOR_STORE_DIR: Path = BASE_DIR / "vector_store"

    # FAISS
    FAISS_INDEX_FILE: str = "faiss.index"
    METADATA_FILE: str = "metadata.pkl"

    # Embedding Model
    EMBEDDING_MODEL: str = "sentence-transformers/all-MiniLM-L6-v2"

    # Chunking
    CHUNK_SIZE: int = 500
    CHUNK_OVERLAP: int = 100

    # Retrieval
    TOP_K: int = 5

    # LLM
    OLLAMA_MODEL: str = "llama3"

    # Gemini API
    GEMINI_API_KEY: str | None = None
    GEMINI_MODEL: str = "gemini-2.5-flash"
    BYPASS_GEMINI: bool = False

    # OpenAI (optional)
    OPENAI_API_KEY: str | None = None

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )
import os
from pathlib import Path

# Force manual parse of .env to override cached environment variables.
# this is necessary if the terminal process has BYPASS_GEMINI cached.
_env_path = Path(__file__).resolve().parent.parent.parent / ".env"
if _env_path.exists():
    with open(_env_path, "r") as _f:
        for _line in _f:
            _line = _line.strip()
            if _line.startswith("BYPASS_GEMINI="):
                _val = _line.split("=", 1)[1].strip().lower()
                os.environ["BYPASS_GEMINI"] = _val

print("RAW ENV:", os.getenv("BYPASS_GEMINI"))

settings = Settings()

# Create directories automatically
settings.UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
settings.VECTOR_STORE_DIR.mkdir(parents=True, exist_ok=True)