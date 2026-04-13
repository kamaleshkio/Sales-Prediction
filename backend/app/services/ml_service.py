import joblib
import pandas as pd
import os
from ..schemas.prediction import PredictionRequest

class MLService:
    def __init__(self):
        self.model = None
        self.load_model()

    def load_model(self):
        # We assume the model is in app/model/model.pkl
        model_path = os.path.join(os.path.dirname(__file__), "..", "model", "model.pkl")
        if os.path.exists(model_path):
            self.model = joblib.load(model_path)
        else:
            print(f"Warning: Model not found at {model_path}. Make sure to run train_model.py")

    def predict(self, request: PredictionRequest) -> float:
        if self.model is None:
            raise ValueError("Model is not loaded")
        
        # Convert request to pandas DataFrame
        df = pd.DataFrame([{
            'Store': request.Store,
            'category': request.category,
            'clothing_type': request.clothing_type,
            'quantity': request.quantity,
            'price': request.price
        }])
        
        # Make prediction
        prediction = self.model.predict(df)
        return float(prediction[0])

ml_service = MLService()
