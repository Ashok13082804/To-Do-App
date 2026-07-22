from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, AuditLog, Task, Note, Document
from app.services.auth_service import get_current_user_id

router = APIRouter(prefix="/admin", tags=["Admin Panel"])

@router.get("/stats")
def get_system_stats(current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    users_count = db.query(User).count()
    tasks_count = db.query(Task).count()
    notes_count = db.query(Note).count()
    docs_count = db.query(Document).count()
    logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(20).all()

    return {
        "system_status": "Healthy (Offline Mode)",
        "users_count": users_count,
        "tasks_count": tasks_count,
        "notes_count": notes_count,
        "docs_count": docs_count,
        "recent_audit_logs": logs
    }
