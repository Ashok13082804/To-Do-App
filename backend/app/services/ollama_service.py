import httpx
import json
import logging
from app.config import settings

logger = logging.getLogger("ollama_service")

class OllamaService:
    def __init__(self):
        self.host = settings.OLLAMA_HOST

    async def is_available(self) -> bool:
        try:
            async with httpx.AsyncClient(timeout=2.0) as client:
                res = await client.get(f"{settings.OLLAMA_HOST}/api/tags")
                return res.status_code == 200
        except Exception:
            return False

    async def generate_response(self, prompt: str, model: str = None, temperature: float = 0.7, system_prompt: str = None) -> str:
        selected_model = model or settings.DEFAULT_MODEL
        url = f"{self.host}/api/generate"
        
        payload = {
            "model": selected_model,
            "prompt": prompt,
            "stream": False,
            "options": {"temperature": temperature}
        }
        if system_prompt:
            payload["system"] = system_prompt

        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(url, json=payload)
                if response.status_code == 200:
                    data = response.json()
                    return data.get("response", "").strip()
                else:
                    logger.warning(f"Ollama returned status {response.status_code}")
                    return self._fallback_response(prompt, selected_model)
        except Exception as e:
            logger.warning(f"Ollama request failed: {str(e)}. Using smart local fallback.")
            return self._fallback_response(prompt, selected_model)

    def _fallback_response(self, prompt: str, model: str) -> str:
        prompt_lower = prompt.lower()
        if "break" in prompt_lower or "subtask" in prompt_lower or "plan" in prompt_lower:
            return (
                "**Local Offline AI Assistant Plan:**\n"
                "1. Analyze target scope & requirements.\n"
                "2. Define project milestone structure.\n"
                "3. Execute primary task deliverables.\n"
                "4. Conduct verification and quality testing.\n"
                "5. Finalize document and mark task complete."
            )
        elif "schedule" in prompt_lower or "time" in prompt_lower:
            return (
                "**Smart Workload Optimization:**\n"
                "- High energy focus block: 09:00 AM - 11:30 AM (Deep Work)\n"
                "- Core execution block: 01:30 PM - 04:00 PM (Priority Tasks)\n"
                "- Quick wins & review: 04:30 PM - 05:30 PM (Administrative & Catch-up)"
            )
        elif "summarize" in prompt_lower or "summary" in prompt_lower:
            return (
                "**Daily Productivity Summary:**\n"
                "You have made great progress today! Stay consistent, protect your focus time, "
                "and complete your top priority items to maintain your productivity streak."
            )
        else:
            return f"[Offline AI Coach]: Keep pushing forward! Structured execution yields great results."

ollama_service = OllamaService()
