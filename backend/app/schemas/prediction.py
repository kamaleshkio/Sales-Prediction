from pydantic import BaseModel

class PredictionRequest(BaseModel):
    Store: str
    category: str
    clothing_type: str
    quantity: float
    price: float

class PredictionResponse(BaseModel):
    predicted_sales_profit: float
