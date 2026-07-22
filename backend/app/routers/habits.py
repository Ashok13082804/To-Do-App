from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Habit, HabitLog
from app.schemas import HabitCreate
from app.services.auth_service import get_current_user_id
import datetime

router = APIRouter(prefix="/habits", tags=["Habits"])

@router.get("/")
def get_habits(current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    habits = db.query(Habit).filter(Habit.user_id == current_user_id).all()
    result = []
    today_str = datetime.date.today().isoformat()
    for h in habits:
        logs = db.query(HabitLog).filter(HabitLog.habit_id == h.id).all()
        logged_today = any(l.completed_date == today_str for l in logs)
        result.append({
            "id": h.id,
            "title": h.title,
            "category": h.category,
            "frequency": h.frequency,
            "target_days_per_week": h.target_days_per_week,
            "current_streak": h.current_streak,
            "longest_streak": h.longest_streak,
            "color": h.color,
            "logged_today": logged_today,
            "logs_count": len(logs)
        })
    return result

@router.post("/")
def create_habit(habit_data: HabitCreate, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    habit = Habit(
        user_id=current_user_id,
        title=habit_data.title,
        category=habit_data.category or "General",
        frequency=habit_data.frequency or "daily",
        target_days_per_week=habit_data.target_days_per_week or 7,
        color=habit_data.color or "#10b981"
    )
    db.add(habit)
    db.commit()
    db.refresh(habit)
    return habit

@router.post("/{habit_id}/log")
def log_habit(habit_id: int, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    habit = db.query(Habit).filter(Habit.id == habit_id, Habit.user_id == current_user_id).first()
    if not habit:
        raise HTTPException(status_code=404, detail="Habit not found")

    today_str = datetime.date.today().isoformat()
    existing_log = db.query(HabitLog).filter(HabitLog.habit_id == habit_id, HabitLog.completed_date == today_str).first()
    
    if existing_log:
        db.delete(existing_log)
        if habit.current_streak > 0:
            habit.current_streak -= 1
        db.commit()
        return {"logged": False, "streak": habit.current_streak}
    else:
        new_log = HabitLog(habit_id=habit_id, completed_date=today_str)
        db.add(new_log)
        habit.current_streak += 1
        if habit.current_streak > habit.longest_streak:
            habit.longest_streak = habit.current_streak
        db.commit()
        return {"logged": True, "streak": habit.current_streak}
