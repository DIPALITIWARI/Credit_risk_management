# Credit Risk Prediction

A Machine Learning project that predicts the likelihood of loan default using an XGBoost classification model.

## Tech Stack
- Python
- XGBoost
- Scikit-learn
- Pandas, NumPy
- FastAPI
- HTML, CSS, JavaScript

## Features
- Loan default prediction (0 or 1).
- Default probability estimation.
- Probability calibration.
- Optimized classification threshold.
- Interactive web interface.

## Project Structure
```text
credit_risk/
├── main.py
├── requirements.txt
├── cred_risk_model.pkl
├── best_threshold.pkl
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```

## Setup

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the backend:

```bash
uvicorn main:app --reload
```

Run the frontend:

```bash
cd frontend
python3 -m http.server 5500
```

Open `http://localhost:5500` in your browser.

API documentation: `http://127.0.0.1:8000/docs`

## Prediction Output

- **0:** No Default
- **1:** Default

The model also returns the probability of loan default.

## Disclaimer
Developed for educational purposes.