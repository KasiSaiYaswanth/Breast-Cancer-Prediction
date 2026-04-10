from fastapi import APIRouter, UploadFile, File
import shutil

router = APIRouter()

@router.post("/report")
def upload_report(file: UploadFile = File(...)):
    # Mock OCR data extraction
    return {
        "message": f"Successfully parsed {file.filename}",
        "extracted_features": {"radius1": 15.5, "texture1": 20.3, "area1": 850.5}
    }

@router.post("/image")
def upload_image(file: UploadFile = File(...)):
    # Mock CNN image prediction
    return {
        "cnn_prediction": "Malignant",
        "confidence": 92.4
    }
