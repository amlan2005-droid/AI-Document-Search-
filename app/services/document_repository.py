import json
from datetime import datetime, timezone
from app.services.database import get_connection


class DocumentRepository:

    # ----------------------------
    # Document Operations
    # ----------------------------

    def clear_documents(self):
        """
        Removes all documents and chunks.
        """
        conn = get_connection()
        conn.execute("DELETE FROM chunks")
        conn.execute("DELETE FROM documents")
        conn.commit()
        conn.close()

    def save_document(
        self,
        filename: str,
        embedding_count: int
    ) -> int:
        """
        Creates a new document and returns its ID.
        """
        conn = get_connection()
        cursor = conn.execute(
            """
            INSERT INTO documents
            (
                filename,
                document_type,
                summary,
                organization,
                created_at,
                embedding_count
            )
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                filename,
                None,
                None,
                None,
                datetime.now(timezone.utc).isoformat(),
                embedding_count
            )
        )
        conn.commit()
        document_id = cursor.lastrowid
        conn.close()

        if document_id is None:
            raise ValueError("Failed to retrieve lastrowid for the inserted document.")

        return document_id

    def get_document(
        self,
        document_id: int
    ):
        """
        Returns one document.
        """
        conn = get_connection()
        row = conn.execute(
            "SELECT * FROM documents WHERE id = ?",
            (document_id,)
        ).fetchone()
        conn.close()
        return row

    def get_latest_document(self):
        """
        Returns the latest uploaded document.
        """
        conn = get_connection()
        row = conn.execute(
            """
            SELECT *
            FROM documents
            ORDER BY id DESC
            LIMIT 1
            """
        ).fetchone()
        conn.close()
        return row

    def list_documents(self):
        """
        Returns all uploaded documents.
        """
        conn = get_connection()
        rows = conn.execute(
            "SELECT * FROM documents ORDER BY id DESC"
        ).fetchall()
        conn.close()
        return rows

    def delete_document(
        self,
        document_id: int
    ):
        """
        Deletes one document and all associated data.
        """
        conn = get_connection()
        conn.execute(
            "DELETE FROM chunks WHERE document_id=?",
            (document_id,)
        )
        conn.execute(
            "DELETE FROM documents WHERE id=?",
            (document_id,)
        )
        conn.commit()
        conn.close()

    # ----------------------------
    # Chunk Operations
    # ----------------------------

    def save_chunks(
        self,
        document_id: int,
        chunks: list[str]
    ):
        """
        Stores chunks belonging to a document.
        """
        conn = get_connection()
        data = [
            (document_id, index, chunk)
            for index, chunk in enumerate(chunks)
        ]
        conn.executemany(
            """
            INSERT INTO chunks (document_id, chunk_index, text)
            VALUES (?, ?, ?)
            """,
            data
        )
        conn.commit()
        conn.close()

    def get_document_chunks(
        self,
        document_id: int
    ) -> list[str]:
        """
        Returns all chunks of a document.
        """
        conn = get_connection()
        rows = conn.execute(
            """
            SELECT text
            FROM chunks
            WHERE document_id=?
            ORDER BY chunk_index
            """,
            (document_id,)
        ).fetchall()
        conn.close()
        return [row["text"] for row in rows]

    def get_chunks(self, document_id: int) -> list[str]:
        """
        Alias of get_document_chunks for backward compatibility.
        """
        return self.get_document_chunks(document_id)

    def get_chunks_by_indices(
        self,
        indices: list[int]
    ) -> list[dict]:
        """
        Used by FAISS retrieval.
        """
        if not indices:
            return []

        conn = get_connection()
        placeholders = ",".join("?" for _ in indices)

        query = f"""
            WITH OrderedChunks AS (
                SELECT
                    d.filename,
                    c.text,
                    (ROW_NUMBER() OVER (ORDER BY c.id) - 1) as global_index
                FROM chunks c
                JOIN documents d ON c.document_id = d.id
            )
            SELECT filename, text, global_index
            FROM OrderedChunks
            WHERE global_index IN ({placeholders})
        """
        rows = conn.execute(query, tuple(indices)).fetchall()
        conn.close()

        mapping = {
            row["global_index"]: {
                "filename": row["filename"],
                "text": row["text"]
            }
            for row in rows
        }

        return [mapping[idx] for idx in indices if idx in mapping]

    # ----------------------------
    # Update Operations
    # ----------------------------

    def save_document_type(
        self,
        document_id: int,
        document_type: str
    ):
        """
        Stores classifier output.
        """
        conn = get_connection()
        conn.execute(
            "UPDATE documents SET document_type = ? WHERE id = ?",
            (document_type, document_id)
        )
        conn.commit()
        conn.close()

    def save_summary(
        self,
        document_id: int,
        summary: str
    ):
        """
        Stores generated summary.
        """
        conn = get_connection()
        conn.execute(
            "UPDATE documents SET summary = ? WHERE id = ?",
            (summary, document_id)
        )
        conn.commit()
        conn.close()

    def save_organization(
        self,
        document_id: int,
        organization: str
    ):
        """
        Stores extracted organization.
        """
        conn = get_connection()
        conn.execute(
            "UPDATE documents SET organization = ? WHERE id = ?",
            (organization, document_id)
        )
        conn.commit()
        conn.close()

    def save_entities(
        self,
        document_id: int,
        entities: dict
    ):
        """
        Stores entity extraction results.
        """
        conn = get_connection()
        conn.execute(
            "UPDATE documents SET entities = ? WHERE id = ?",
            (json.dumps(entities), document_id)
        )
        conn.commit()
        conn.close()

    def save_actions(
        self,
        document_id: int,
        actions: dict
    ):
        """
        Stores action extraction results.
        """
        conn = get_connection()
        conn.execute(
            "UPDATE documents SET actions = ? WHERE id = ?",
            (json.dumps(actions), document_id)
        )
        conn.commit()
        conn.close()

    def save_decision(
        self,
        document_id: int,
        decision: dict
    ):
        """
        Stores DecisionAgent output.
        """
        conn = get_connection()
        conn.execute(
            "UPDATE documents SET decision = ? WHERE id = ?",
            (json.dumps(decision), document_id)
        )
        conn.commit()
        conn.close()

    # ----------------------------
    # Retrieve AI Results Operations
    # ----------------------------

    def get_document_summary(
        self,
        document_id: int
    ) -> str | None:
        """
        Retrieves the generated summary of the document.
        """
        conn = get_connection()
        row = conn.execute(
            "SELECT summary FROM documents WHERE id = ?",
            (document_id,)
        ).fetchone()
        conn.close()
        return row["summary"] if row else None

    def get_document_entities(
        self,
        document_id: int
    ) -> dict:
        """
        Retrieves entity extraction results.
        """
        conn = get_connection()
        row = conn.execute(
            "SELECT entities FROM documents WHERE id = ?",
            (document_id,)
        ).fetchone()
        conn.close()
        if row and row["entities"]:
            try:
                return json.loads(row["entities"])
            except Exception:
                pass
        return {}

    def get_document_actions(
        self,
        document_id: int
    ) -> dict:
        """
        Retrieves action extraction results.
        """
        conn = get_connection()
        row = conn.execute(
            "SELECT actions FROM documents WHERE id = ?",
            (document_id,)
        ).fetchone()
        conn.close()
        if row and row["actions"]:
            try:
                return json.loads(row["actions"])
            except Exception:
                pass
        return {}

    def get_document_decision(
        self,
        document_id: int
    ) -> dict:
        """
        Retrieves DecisionAgent output.
        """
        conn = get_connection()
        row = conn.execute(
            "SELECT decision FROM documents WHERE id = ?",
            (document_id,)
        ).fetchone()
        conn.close()
        if row and row["decision"]:
            try:
                return json.loads(row["decision"])
            except Exception:
                pass
        return {}