from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models import Task, TaskComment, User
from app.schemas import TaskCreate, TaskUpdate, TaskCommentCreate
from app.services.auth_service import get_current_user_id
import datetime

router = APIRouter(prefix="/tasks", tags=["Tasks"])

@router.get("/")
def get_tasks(
    status: Optional[str] = None,
    priority: Optional[str] = None,
    category: Optional[str] = None,
    current_user_id: int = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    query = db.query(Task).filter(Task.user_id == current_user_id, Task.is_archived == False)
    if status:
        query = query.filter(Task.status == status)
    if priority:
        query = query.filter(Task.priority == priority)
    if category:
        query = query.filter(Task.category == category)
    
    tasks = query.order_by(Task.is_pinned.desc(), Task.created_at.desc()).all()
    return tasks

@router.post("/")
def create_task(task_data: TaskCreate, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    new_task = Task(
        user_id=current_user_id,
        title=task_data.title,
        description=task_data.description,
        project_id=task_data.project_id,
        parent_id=task_data.parent_id,
        status=task_data.status or "todo",
        priority=task_data.priority or "medium",
        is_urgent=task_data.is_urgent or False,
        is_important=task_data.is_important or True,
        category=task_data.category or "General",
        due_date=task_data.due_date,
        estimated_minutes=task_data.estimated_minutes or 30,
        tags=task_data.tags or "",
        color=task_data.color or "#6366f1",
        emoji=task_data.emoji or "📌",
        recurring_rule=task_data.recurring_rule
    )
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task

@router.put("/{task_id}")
def update_task(task_id: int, task_data: TaskUpdate, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id, Task.user_id == current_user_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    for key, value in task_data.dict(exclude_unset=True).items():
        setattr(task, key, value)

    # Award XP if completed
    if task_data.status == "completed" and task.completed_at is None:
        task.completed_at = datetime.datetime.utcnow()
        user = db.query(User).filter(User.id == current_user_id).first()
        if user:
            user.xp += 25
            user.coins += 5
            if user.xp >= user.level * 100:
                user.level += 1
            db.commit()

    db.commit()
    db.refresh(task)
    return task

@router.delete("/{task_id}")
def delete_task(task_id: int, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id, Task.user_id == current_user_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(task)
    db.commit()
    return {"message": "Task deleted successfully"}

@router.post("/{task_id}/comments")
def add_comment(task_id: int, comment_data: TaskCommentCreate, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == current_user_id).first()
    comment = TaskComment(
        task_id=task_id,
        author_name=user.username if user else "User",
        content=comment_data.content
    )
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment
