
from pathlib import Path
import joblib
import pandas as pd

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "upi_sentinel_sgd_v1.joblib"

saved_model = joblib.load(MODEL_PATH)

classifier = saved_model["model"]
preprocessor = saved_model["preprocessor"]
FRAUD_THRESHOLD = saved_model["fraud_threshold"]

FEATURE_COLUMNS = saved_model["feature_columns"]

app = FastAPI(
    title="UPI SENTINEL AI",
    description="AI-powered UPI fraud detection API",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'https://upi-sentinel-ai-y32z.vercel.app',
        'https://upi-sentinel-ai.vercel.app'
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



class Transaction(BaseModel):
    step: int
    type: Literal[
        "PAYMENT",
        "TRANSFER",
        "CASH_OUT",
        "CASH_IN",
        "DEBIT"
    ]
    amount: float = Field(ge=0)
    oldbalanceOrg: float
    newbalanceOrig: float
    oldbalanceDest: float
    newbalanceDest: float


@app.get("/")
def home():
    return {
        "project": "UPI SENTINEL AI",
        "status": "RUNNING",
        "model": saved_model["model_algorithm"]
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True
    }


@app.post("/predict")
def predict(transaction: Transaction):

    transaction_data = pd.DataFrame(
        [transaction.model_dump()]
    )

    transaction_data = transaction_data[FEATURE_COLUMNS]

    transformed_data = preprocessor.transform(
        transaction_data
    )

    probability = float(
        classifier.predict_proba(transformed_data)[0][1]
    )

    prediction = int(
        probability >= FRAUD_THRESHOLD
    )

    return {
        "fraud_probability": probability,
        "fraud_threshold": FRAUD_THRESHOLD,
        "prediction": prediction,
        "decision": (
            "FRAUD ALERT"
            if prediction == 1
            else "GENUINE"
        )
    }
