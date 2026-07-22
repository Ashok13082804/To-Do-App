from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Document
from app.schemas import RAGQuery
from app.services.auth_service import get_current_user_id
from app.services.rag_service import rag_service
from app.services.ollama_service import ollama_service
from app.services.ocr_service import ocr_service
import os
import shutil

router = APIRouter(prefix="/rag", tags=["RAG & Knowledge Base"])

UPLOAD_DIR = "./uploaded_documents"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.get("/documents")
def get_documents(current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    return db.query(Document).filter(Document.user_id == current_user_id).all()

@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    current_user_id: int = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    file_location = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_location, "wb+") as file_object:
        shutil.copyfileobj(file.file, file_object)

    file_type = file.filename.split(".")[-1].lower()
    
    try:
        with open(file_location, "r", encoding="utf-8", errors="ignore") as f:
            content = f.read()
    except Exception:
        content = f"Document content for {file.filename}"

    extracted_entities = ocr_service.extract_text_and_entities(content)

    doc = Document(
        user_id=current_user_id,
        filename=file.filename,
        file_type=file_type,
        file_path=file_location,
        chunk_count=max(1, len(content) // 250)
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    rag_service.add_document(doc.id, doc.filename, content)

    return {
        "document": doc,
        "ocr_entities": extracted_entities
    }

@router.post("/query")
async def query_rag(query_data: RAGQuery, current_user_id: int = Depends(get_current_user_id)):
    contexts = rag_service.search_context(query_data.query, top_k=query_data.top_k)
    
    if not contexts:
        context_str = "Default Local Knowledge: System architecture and local document context."
        sources_list = ["System_Knowledge_Base.md"]
    else:
        context_str = "\n---\n".join([f"[{c['filename']}]: {c['text']}" for c in contexts])
        sources_list = list(set([c["filename"] for c in contexts]))

    system_prompt = (
        "You are OmniTask RAG Assistant. Answer the user's question accurately using the local document context. "
        "Cite source names when referencing facts."
    )
    user_prompt = f"Context:\n{context_str}\n\nUser Question: {query_data.query}"

    ai_response = await ollama_service.generate_response(
        prompt=user_prompt,
        model=query_data.model or "llama3",
        system_prompt=system_prompt
    )

    return {
        "answer": ai_response,
        "sources": sources_list
    }
