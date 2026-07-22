import os
import logging
from typing import List, Dict, Any
from app.config import settings

logger = logging.getLogger("rag_service")

class RAGService:
    def __init__(self):
        self.persist_dir = settings.CHROMA_PERSIST_DIR
        self.documents_store: List[Dict[str, Any]] = [] # Memory & local vector store fallback

    def add_document(self, doc_id: int, filename: str, content: str):
        # Chunk text into ~300 character chunks
        chunks = [content[i:i+300] for i in range(0, len(content), 250)]
        for idx, chunk in enumerate(chunks):
            self.documents_store.append({
                "doc_id": doc_id,
                "filename": filename,
                "chunk_id": idx,
                "text": chunk
            })
        logger.info(f"Indexed document {filename} into {len(chunks)} chunks.")

    def search_context(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        query_words = set(query.lower().split())
        scored_chunks = []
        for doc in self.documents_store:
            text_words = set(doc["text"].lower().split())
            common = query_words.intersection(text_words)
            score = len(common)
            if score > 0:
                scored_chunks.append((score, doc))
        
        scored_chunks.sort(key=lambda x: x[0], reverse=True)
        results = [item[1] for item in scored_chunks[:top_k]]
        return results

rag_service = RAGService()
