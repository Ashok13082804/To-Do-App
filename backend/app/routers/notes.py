from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Note
from app.schemas import NoteCreate
from app.services.auth_service import get_current_user_id

router = APIRouter(prefix="/notes", tags=["Notes"])

@router.get("/")
def get_notes(current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    return db.query(Note).filter(Note.user_id == current_user_id).order_by(Note.is_pinned.desc(), Note.updated_at.desc()).all()

@router.post("/")
def create_note(note_data: NoteCreate, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    note = Note(
        user_id=current_user_id,
        title=note_data.title,
        content=note_data.content,
        category=note_data.category or "General",
        is_encrypted=note_data.is_encrypted or False,
        tags=note_data.tags or ""
    )
    db.add(note)
    db.commit()
    db.refresh(note)
    return note

@router.delete("/{note_id}")
def delete_note(note_id: int, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    note = db.query(Note).filter(Note.id == note_id, Note.user_id == current_user_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    db.delete(note)
    db.commit()
    return {"message": "Note deleted"}
