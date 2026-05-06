# Healthify AgriTech ML Service

Python FastAPI service for ML predictions.

## Run locally

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000