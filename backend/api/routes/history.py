from fastapi import APIRouter
router = APIRouter()

@router.get("/")
def get_user_history():
    return [
        {"id": "1", "date": "2026-04-01", "result": "Benign", "confidence": 95.0, "risk_level": "Low"},
        {"id": "2", "date": "2026-04-05", "result": "Malignant", "confidence": 88.5, "risk_level": "High"}
    ]
