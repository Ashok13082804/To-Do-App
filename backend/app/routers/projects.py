from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Project, Workspace
from app.schemas import ProjectCreate
from app.services.auth_service import get_current_user_id

router = APIRouter(prefix="/projects", tags=["Projects"])

@router.get("/")
def get_projects(current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    return db.query(Project).filter(Project.user_id == current_user_id).all()

@router.post("/")
def create_project(project_data: ProjectCreate, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    project = Project(
        user_id=current_user_id,
        name=project_data.name,
        description=project_data.description,
        workspace_id=project_data.workspace_id,
        color=project_data.color or "#3b82f6",
        emoji=project_data.emoji or "📁"
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return project

@router.delete("/{project_id}")
def delete_project(project_id: int, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id, Project.user_id == current_user_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()
    return {"message": "Project deleted"}
