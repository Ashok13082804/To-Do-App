from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# --- Auth Schemas ---
class UserRegister(BaseModel):
    email: EmailStr
    username: str
    password: str

class UserLogin(BaseModel):
    username_or_email: str
    password: str
    remember_me: Optional[bool] = False
    captcha_token: Optional[str] = None
    totp_code: Optional[str] = None

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: dict

class UserProfileUpdate(BaseModel):
    theme: Optional[str] = None
    accent_color: Optional[str] = None
    timezone: Optional[str] = None
    ai_personality: Optional[str] = None
    avatar_url: Optional[str] = None

# --- Task Schemas ---
class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    project_id: Optional[int] = None
    parent_id: Optional[int] = None
    status: Optional[str] = "todo"
    priority: Optional[str] = "medium"
    is_urgent: Optional[bool] = False
    is_important: Optional[bool] = True
    category: Optional[str] = "General"
    due_date: Optional[datetime] = None
    estimated_minutes: Optional[int] = 30
    tags: Optional[str] = ""
    color: Optional[str] = "#6366f1"
    emoji: Optional[str] = "📌"
    recurring_rule: Optional[str] = None

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    is_urgent: Optional[bool] = None
    is_important: Optional[bool] = None
    category: Optional[str] = None
    due_date: Optional[datetime] = None
    estimated_minutes: Optional[int] = None
    actual_minutes: Optional[int] = None
    tags: Optional[str] = None
    is_pinned: Optional[bool] = None
    is_favorite: Optional[bool] = None
    is_archived: Optional[bool] = None

class TaskCommentCreate(BaseModel):
    content: str

# --- Project Schemas ---
class ProjectCreate(BaseModel):
    name: str
    description: Optional[str] = None
    workspace_id: Optional[int] = None
    color: Optional[str] = "#3b82f6"
    emoji: Optional[str] = "📁"

# --- Habit Schemas ---
class HabitCreate(BaseModel):
    title: str
    category: Optional[str] = "General"
    frequency: Optional[str] = "daily"
    target_days_per_week: Optional[int] = 7
    color: Optional[str] = "#10b981"

# --- Goal Schemas ---
class GoalCreate(BaseModel):
    title: str
    description: Optional[str] = None
    target_type: Optional[str] = "SMART"
    life_area: Optional[str] = "Career"
    target_date: Optional[datetime] = None

# --- Note Schemas ---
class NoteCreate(BaseModel):
    title: str
    content: str
    category: Optional[str] = "General"
    is_encrypted: Optional[bool] = False
    tags: Optional[str] = ""

# --- AI Schemas ---
class AIPrompt(BaseModel):
    prompt: str
    model: Optional[str] = "llama3"
    temperature: Optional[float] = 0.7
    context_mode: Optional[str] = "general" # general, rag, breakdown, schedule

class AITaskGenerationRequest(BaseModel):
    prompt: str
    model: Optional[str] = "llama3"

class RAGQuery(BaseModel):
    query: str
    top_k: Optional[int] = 3
    model: Optional[str] = "llama3"

# --- Expense Schema ---
class ExpenseCreate(BaseModel):
    title: str
    amount: float
    category: Optional[str] = "General"
    date: str
    task_id: Optional[int] = None
