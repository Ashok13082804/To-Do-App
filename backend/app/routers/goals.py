from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Goal
from app.schemas import GoalCreate
from app.services.auth_service import get_current_user_id

router = APIRouter(prefix="/goals", tags=["Goals"])

@router.get("/")
def get_goals(current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    return db.query(Goal).filter(Goal.user_id == current_user_id).all()

@router.post("/")
def create_goal(goal_data: GoalCreate, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    goal = Goal(
        user_id=current_user_id,
        title=goal_data.title,
        description=goal_data.description,
        target_type=goal_data.target_type or "SMART",
        life_area=goal_data.life_area or "Career",
        target_date=goal_data.target_date
    )
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return goal

@router.put("/{goal_id}/progress")
def update_goal_progress(goal_id: int, progress: int, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == current_user_id).first()
    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")
    goal.progress_percentage = max(0, min(100, progress))
    db.commit()
    return goal
