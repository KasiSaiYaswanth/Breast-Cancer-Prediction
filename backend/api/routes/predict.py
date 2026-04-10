from fastapi import APIRouter, HTTPException
from api.schemas import TumorFeatures, PredictionResponse
from ml_models.ensemble import EnsemblePredictor

router = APIRouter()
predictor = EnsemblePredictor()

@router.post("/tabular", response_model=PredictionResponse)
def predict_tabular(features: TumorFeatures):
    try:
        # Re-initialize or load models dynamic if needed, but here we run in-memory
        feature_dict = features.dict()
        result = predictor.predict(feature_dict)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
