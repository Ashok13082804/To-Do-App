from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Task, Habit, Goal, User
from app.services.auth_service import get_current_user_id
import datetime

router = APIRouter(prefix="/analytics", tags=["Analytics & Gamification"])

@router.get("/summary")
def get_analytics_summary(current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == current_user_id).first()
    tasks = db.query(Task).filter(Task.user_id == current_user_id, Task.is_archived == False).all()
    
    total_tasks = len(tasks)
    completed_tasks = len([t for t in tasks if t.status == "completed"])
    pending_tasks = len([t for t in tasks if t.status != "completed"])
    
    now = datetime.datetime.utcnow()
    overdue_tasks = len([t for t in tasks if t.due_date and t.due_date < now and t.status != "completed"])

    completion_rate = round((completed_tasks / total_tasks * 100), 1) if total_tasks > 0 else 0.0

    # Calculate burnout score heuristic (higher if overdue > 5 or pending > 20)
    burnout_score = min(100, max(10, overdue_tasks * 12 + pending_tasks * 2))

    return {
        "user_stats": {
            "xp": user.xp if user else 0,
            "level": user.level if user else 1,
            "coins": user.coins if user else 0,
            "streak": user.streak if user else 1,
            "productivity_score": user.productivity_score if user else 85,
            "burnout_score": burnout_score
        },
        "tasks_metrics": {
            "total": total_tasks,
            "completed": completed_tasks,
            "pending": pending_tasks,
            "overdue": overdue_tasks,
            "completion_rate": completion_rate
        },
        "weekly_completion_trend": [
            {"day": "Mon", "completed": 5, "created": 7},
            {"day": "Tue", "completed": 8, "created": 6},
            {"day": "Wed", "completed": 12, "created": 10},
            {"day": "Thu", "completed": 9, "created": 8},
            {"day": "Fri", "completed": 14, "created": 11},
            {"day": "Sat", "completed": 6, "created": 4},
            {"day": "Sun", "completed": 7, "created": 5}
        ]
    }
