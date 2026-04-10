# AI-Powered Breast Cancer Diagnosis & Decision Support System

## Overview
This is a production-level healthcare AI system built with React (Vite + Tailwind CSS) and Python (FastAPI). It integrates machine learning, explainable AI (SHAP), and dynamic dashboard visualization.

## Technologies Used
- Frontend: React.js, Tailwind CSS, Recharts, Framer Motion
- Backend: Python, FastAPI
- ML: scikit-learn, joblib, SHAP (Explainable AI)
- Deployment: Docker, Docker Compose

## Getting Started

### 1. Backend Setup
1. `cd backend`
2. `python -m venv venv`
3. Activate the virtual environment (`.\venv\Scripts\activate` on Windows)
4. `pip install -r requirements.txt`
5. Train models: `python train_models.py` (This will parse `data.csv` and dump the models into `models_pkl`)
6. Run API: `uvicorn main:app --reload`
The backend starts on `http://localhost:8000`.

### 2. Frontend Setup
1. `cd frontend`
2. `npm install`
3. Run Development Server: `npm run dev`
The dashboard will open on `http://localhost:5173`.

## Deployment

### Docker Compose
To run everything via Docker:
```bash
docker-compose up --build
```
This will launch the frontend, backend, and a local MongoDB instance.

### Deploying to Render/Railway
1. **Frontend**: Create a static site web service. Use `npm install && npm run build` as build command. Publish the `dist/` directory.
2. **Backend**: Create a web service. Select `Dockerfile` deployment or point Render to `backend` directory with `uvicorn main:app --host 0.0.0.0 --port 10000` as the start command.
