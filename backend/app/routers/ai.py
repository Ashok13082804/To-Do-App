from fastapi import APIRouter, Depends, HTTPException, Query
from app.schemas import AIPrompt, AITaskGenerationRequest
from app.services.auth_service import get_current_user_id
from app.services.ollama_service import ollama_service
from typing import Optional, List, Dict, Any

router = APIRouter(prefix="/ai", tags=["AI & Multi-Agent Engine"])

@router.get("/status")
async def check_ai_status():
    available = await ollama_service.is_available()
    return {
        "status": "online" if available else "offline_fallback",
        "provider": "Ollama Local",
        "supported_models": ["llama3", "deepseek-r1", "mistral", "phi", "gemma", "qwen"],
        "agents": [
            "Task Planner Agent", "Scheduler Agent", "Productivity Coach Agent",
            "Knowledge Agent", "Reminder Agent", "Analytics Agent",
            "Habit Coach Agent", "Project Manager Agent"
        ]
    }

@router.post("/prompt")
async def send_ai_prompt(prompt_data: AIPrompt, current_user_id: int = Depends(get_current_user_id)):
    system_prompts = {
        "general": "You are OmniTask AI, an expert offline productivity assistant.",
        "task_planner": "You are the Task Planner Agent. Break big goals into clear, actionable subtasks with time estimates and milestones.",
        "scheduler": "You are the Smart Scheduler Agent. Optimize schedules, prevent overbooking, and balance focus work.",
        "coach": "You are the Personal Productivity Coach Agent. Motivate the user, suggest rest, and optimize work-life balance.",
        "knowledge": "You are the Knowledge RAG Agent. Retrieve facts from user notes and documents to give accurate answers.",
        "project_manager": "You are the Project Manager Agent. Provide project structure, risk assessments, and Gantt milestones."
    }

    system_prompt = system_prompts.get(prompt_data.context_mode, system_prompts["general"])

    response_text = await ollama_service.generate_response(
        prompt=prompt_data.prompt,
        model=prompt_data.model,
        temperature=prompt_data.temperature or 0.7,
        system_prompt=system_prompt
    )
    return {"response": response_text, "model": prompt_data.model or "llama3", "context_mode": prompt_data.context_mode}

@router.post("/generate-task-breakdown")
async def generate_task_breakdown(request: AITaskGenerationRequest, current_user_id: int = Depends(get_current_user_id)):
    prompt = (
        f"The user wants to accomplish: '{request.prompt}'.\n"
        "Generate a complete project plan including:\n"
        "1. Project Title & Milestones\n"
        "2. Actionable Subtasks with time estimates (in minutes)\n"
        "3. Priority (Critical, High, Medium, Low)\n"
        "4. Required Dependencies and Resources."
    )
    system_prompt = "You are the Task Planner Agent. Return structured bullet points for immediate execution."
    
    breakdown_text = await ollama_service.generate_response(
        prompt=prompt,
        model=request.model,
        system_prompt=system_prompt
    )
    return {"prompt": request.prompt, "breakdown": breakdown_text}

@router.post("/generate-roadmap")
async def generate_roadmap(topic: str = Query(...), type_: str = Query("coding"), current_user_id: int = Depends(get_current_user_id)):
    prompt = (
        f"Generate a comprehensive {type_} learning roadmap for: '{topic}'.\n"
        "Include weekly milestones, practice projects, daily study goals, and revision schedule."
    )
    roadmap = await ollama_service.generate_response(prompt=prompt)
    return {"topic": topic, "type": type_, "roadmap": roadmap}

@router.post("/meeting-extract")
async def meeting_extract(notes: str, current_user_id: int = Depends(get_current_user_id)):
    prompt = (
        f"Analyze these meeting notes and extract:\n"
        f"1. Action Items (Tasks)\n"
        f"2. Deadlines Detected\n"
        f"3. Key Decisions Made\n"
        f"4. Follow-up Tasks\n\nNotes:\n{notes}"
    )
    system_prompt = "You are the AI Meeting Assistant. Extract clear actionable items."
    summary = await ollama_service.generate_response(prompt=prompt, system_prompt=system_prompt)
    return {"summary": summary}

@router.post("/goal-convert")
async def goal_convert(goal: str, current_user_id: int = Depends(get_current_user_id)):
    prompt = (
        f"Convert this goal into a SMART Goal & OKR plan: '{goal}'.\n"
        "Provide Key Results, weekly sub-goals, milestone targets, and risk prevention tips."
    )
    plan = await ollama_service.generate_response(prompt=prompt)
    return {"goal": goal, "plan": plan}
