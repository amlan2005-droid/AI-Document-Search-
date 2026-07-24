import sqlite3
from app.core.config import settings

DB_PATH = settings.VECTOR_STORE_DIR / "documents.db"


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    # Check if the old single-table schema exists and drop it to migrate to the new schema
    try:
        cursor.execute("SELECT chunk_index FROM documents LIMIT 1")
        cursor.execute("DROP TABLE documents")
    except sqlite3.OperationalError:
        pass

    conn.execute("""
    CREATE TABLE IF NOT EXISTS documents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filename TEXT NOT NULL,
        document_type TEXT,
        summary TEXT,
        organization TEXT,
        entities TEXT,
        actions TEXT,
        decision TEXT,
        created_at TEXT,
        embedding_count INTEGER
    )
    """)

    # Ensure new columns exist in case the table was created under an older schema
    for col in ["entities", "actions", "decision"]:
        try:
            conn.execute(f"ALTER TABLE documents ADD COLUMN {col} TEXT")
        except sqlite3.OperationalError:
            pass

    conn.execute("""
    CREATE TABLE IF NOT EXISTS chunks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        document_id INTEGER NOT NULL,
        chunk_index INTEGER NOT NULL,
        text TEXT NOT NULL,
        FOREIGN KEY(document_id) REFERENCES documents(id) ON DELETE CASCADE
    )
    """)

    conn.commit()
    conn.close()