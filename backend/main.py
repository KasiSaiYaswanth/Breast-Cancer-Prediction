from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import predict, auth, history, upload

app = FastAPI(title="Breast Cancer AI System", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(predict.router, prefix="/api/predict", tags=["Prediction"])
app.include_router(history.router, prefix="/api/history", tags=["History"])
app.include_router(upload.router, prefix="/api/upload", tags=["Upload"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI-Powered Breast Cancer Diagnosis System API"}
