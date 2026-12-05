# UPI SENTINEL AI

### AI-Powered UPI Fraud Detection System

UPI SENTINEL AI is a machine-learning-based transaction fraud detection application with a React dashboard and FastAPI backend.

## Features

- Machine learning-based fraud prediction
- Fraud probability calculation
- Configurable classification threshold
- Transaction input validation
- Real-time prediction API
- Interactive React dashboard
- Fraud and genuine transaction classification

## Technology Stack

### Frontend
- React
- Vite
- Axios
- Recharts
- CSS

### Backend
- Python
- FastAPI
- Pydantic
- Uvicorn

### Machine Learning
- Scikit-learn
- SGDClassifier
- Pandas
- NumPy
- Joblib

## Project Structure

```text
UPI_SENTINEL_AI/
|-- backend/
|-- frontend/
|-- models/
|-- Dataset/
|-- notebooks/
|-- reports/
|-- README.md
```

## Local Setup

### 1. Install backend dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Start backend

```bash
python -m uvicorn main:app --reload --port 8000
```

Backend: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 3. Install frontend dependencies

```bash
cd frontend
npm install
```

### 4. Start frontend

```bash
npm run dev
```

Frontend: http://127.0.0.1:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Project information |
| GET | /health | Backend health check |
| POST | /predict | Fraud prediction |

## Model Validation

Configured classification threshold: approximately 0.8893.

Recorded integration tests:
- High-risk transaction: FRAUD ALERT
- Genuine transaction: GENUINE
- Frontend-backend integration: PASSED

These test scenarios do not guarantee accuracy on future real-world transactions.

## Important Notes

- Dashboard chart uses illustrative sample data.
- Transaction history and session statistics are browser-session based.
- Predictions should be evaluated on independent datasets before real-world use.
- Do not commit passwords, API keys, credentials, or sensitive transaction data.

## Project Status

Local frontend and backend integration verified.

Public deployment is planned separately.

## Author

M. Harini

B.Tech Artificial Intelligence and Data Science

---

UPI SENTINEL AI - Intelligent Transaction Fraud Detection
