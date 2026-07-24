# Supported file types
SUPPORTED_FILE_TYPES = [".pdf"]

# API Messages
UPLOAD_SUCCESS = "PDF uploaded and processed successfully."
UPLOAD_FAILED = "Failed to process PDF."

QUESTION_REQUIRED = "Question cannot be empty."
NO_DOCUMENTS_FOUND = "No documents found in the vector store."

# Retrieval
DEFAULT_TOP_K = 5
MAX_TOP_K = 20

# Chunk Metadata Keys
TEXT_KEY = "text"
SOURCE_KEY = "source"
PAGE_KEY = "page"
CHUNK_ID_KEY = "chunk_id"

# FAISS
VECTOR_INDEX_NAME = "faiss.index"
METADATA_NAME = "metadata.pkl"

# Prompt Templates
RAG_SYSTEM_PROMPT = """
You are a helpful AI assistant.

Answer the user's question using ONLY the provided context.

If the answer is not found in the context,
say:
'I could not find sufficient information in the uploaded documents.'

Always provide concise and factual answers.
"""

# Status Messages
STATUS_SUCCESS = "success"
STATUS_FAILED = "failed"