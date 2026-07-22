import re
from typing import Dict, Any, List

class OCRService:
    @staticmethod
    def extract_text_and_entities(raw_text: str) -> Dict[str, Any]:
        # Regex patterns for offline entity extraction
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        phone_pattern = r'\+?\d[\d\s-]{8,}\d'
        date_pattern = r'\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}/\d{1,2}/\d{2,4}\b'
        
        emails = re.findall(email_pattern, raw_text)
        phones = re.findall(phone_pattern, raw_text)
        dates = re.findall(date_pattern, raw_text)
        
        # Simple task extraction heuristic (lines starting with -, *, checkbox, or action words)
        lines = raw_text.split('\n')
        extracted_tasks: List[str] = []
        for line in lines:
            line_clean = line.strip()
            if line_clean.startswith(('-', '*', '[ ]', 'TODO:', 'Task:')):
                extracted_tasks.append(re.sub(r'^[-*\[\]\s:]+', '', line_clean))
            elif any(action in line_clean.lower() for action in ['call', 'meeting', 'review', 'buy', 'send', 'submit', 'complete']):
                if len(line_clean) > 5 and len(line_clean) < 100:
                    extracted_tasks.append(line_clean)

        return {
            "text": raw_text,
            "emails": list(set(emails)),
            "phones": list(set(phones)),
            "dates": list(set(dates)),
            "suggested_tasks": list(set(extracted_tasks))
        }

ocr_service = OCRService()
