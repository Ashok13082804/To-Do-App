from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Session as UserSession, AuditLog
from app.schemas import UserRegister, UserLogin, TokenResponse, UserProfileUpdate
from app.services.auth_service import hash_password, verify_password, create_access_token, create_refresh_token, get_current_user_id
import datetime

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=TokenResponse)
def register(user_data: UserRegister, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter((User.email == user_data.email) | (User.username == user_data.username)).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Username or Email already registered")

    new_user = User(
        email=user_data.email,
        username=user_data.username,
        hashed_password=hash_password(user_data.password)
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    access_token = create_access_token({"sub": str(new_user.id)})
    refresh_token = create_refresh_token({"sub": str(new_user.id)})

    # Log audit
    db.add(AuditLog(user_id=new_user.id, action="USER_REGISTERED", details=f"User {new_user.username} created account"))
    db.commit()

    user_dict = {
        "id": new_user.id,
        "email": new_user.email,
        "username": new_user.username,
        "theme": new_user.theme,
        "accent_color": new_user.accent_color,
        "xp": new_user.xp,
        "level": new_user.level,
        "streak": new_user.streak
    }
    return {"access_token": access_token, "refresh_token": refresh_token, "token_type": "bearer", "user": user_dict}

@router.post("/login", response_model=TokenResponse)
def login(login_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(
        (User.email == login_data.username_or_email) | (User.username == login_data.username_or_email)
    ).first()
    
    if not user or not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid username/email or password")

    access_token = create_access_token({"sub": str(user.id)})
    refresh_token = create_refresh_token({"sub": str(user.id)})

    # Create active session record
    session_rec = UserSession(
        user_id=user.id,
        device_name="Web Browser (Local)",
        refresh_token=refresh_token
    )
    db.add(session_rec)

    # Audit log
    db.add(AuditLog(user_id=user.id, action="USER_LOGIN", details="User logged in successfully"))
    db.commit()

    user_dict = {
        "id": user.id,
        "email": user.email,
        "username": user.username,
        "theme": user.theme,
        "accent_color": user.accent_color,
        "xp": user.xp,
        "level": user.level,
        "streak": user.streak
    }
    return {"access_token": access_token, "refresh_token": refresh_token, "token_type": "bearer", "user": user_dict}

@router.get("/me")
def get_profile(current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == current_user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {
        "id": user.id,
        "email": user.email,
        "username": user.username,
        "theme": user.theme,
        "accent_color": user.accent_color,
        "timezone": user.timezone,
        "ai_personality": user.ai_personality,
        "avatar_url": user.avatar_url,
        "xp": user.xp,
        "level": user.level,
        "coins": user.coins,
        "streak": user.streak,
        "productivity_score": user.productivity_score,
        "is_2fa_enabled": user.is_2fa_enabled,
        "biometric_enabled": user.biometric_enabled
    }

@router.put("/profile")
def update_profile(profile_data: UserProfileUpdate, current_user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == current_user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if profile_data.theme is not None:
        user.theme = profile_data.theme
    if profile_data.accent_color is not None:
        user.accent_color = profile_data.accent_color
    if profile_data.timezone is not None:
        user.timezone = profile_data.timezone
    if profile_data.ai_personality is not None:
        user.ai_personality = profile_data.ai_personality
    if profile_data.avatar_url is not None:
        user.avatar_url = profile_data.avatar_url

    db.commit()
    db.refresh(user)
    return {"message": "Profile updated successfully", "theme": user.theme, "accent_color": user.accent_color}
