from pydantic import BaseModel
from typing import List, Dict, Optional

class UserCreate(BaseModel):
    username: str
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class TumorFeatures(BaseModel):
    radius1: float
    texture1: float
    perimeter1: float
    area1: float
    smoothness1: float
    compactness1: float
    concavity1: float
    concave_points1: float
    symmetry1: float
    fractal_dimension1: float
    radius2: float
    texture2: float
    perimeter2: float
    area2: float
    smoothness2: float
    compactness2: float
    concavity2: float
    concave_points2: float
    symmetry2: float
    fractal_dimension2: float
    radius3: float
    texture3: float
    perimeter3: float
    area3: float
    smoothness3: float
    compactness3: float
    concavity3: float
    concave_points3: float
    symmetry3: float
    fractal_dimension3: float

class PredictionResponse(BaseModel):
    ensemble_prediction: str
    confidence: float
    risk_level: str
    models_breakdown: Dict[str, str]
    shap_values: Optional[Dict[str, float]]
    top_features: Optional[List[str]]
