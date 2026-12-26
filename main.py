
from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import joblib
from contextlib import asynccontextmanager

ml_model = {}

class LoanApplication(BaseModel):
    person_age: int
    person_income: float
    person_home_ownership: str
    person_emp_length: float  # Check training data dtype
    loan_intent: str
    loan_grade: str
    loan_amnt: float
    loan_int_rate: float
    loan_percent_income: float
    cb_person_default_on_file: str
    cb_person_cred_hist_length: float


@asynccontextmanager
async def lifespan(app: FastAPI):
    ml_model['model'] = joblib.load('cred_risk_model.pkl')
    ml_model['threshold'] = joblib.load('best_threshold.pkl')
    
    print(type(ml_model['model']))
    print(ml_model['model'])
    yield

    ml_model.clear()


app = FastAPI(lifespan=lifespan)
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5500"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.post("/predict")
def predict(data: LoanApplication):

    input_data = pd.DataFrame([data.model_dump()])

    print("INPUT DATA:")
    print(input_data)

    print("\nCATEGORICAL VALUES:")
    for col in input_data.select_dtypes(include='object').columns:
        print(col, input_data[col].unique())

    prediction_probab = ml_model['model'].predict_proba(input_data)[:, 1][0]

    prediction = int(prediction_probab >= ml_model['threshold'])
    print(input_data.to_dict(orient='records'))
    return {
        "prediction": prediction,
        "probability_of_default": float(prediction_probab),
        "result": "Default" if prediction == 1 else "No Default"
    }

@app.get("/greet")
def f_greet():
    return {"message": "Hello, World!"}
