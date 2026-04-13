from fastapi import APIRouter, Depends, HTTPException
from ..schemas.prediction import PredictionRequest, PredictionResponse
from ..services.ml_service import ml_service
from ..core.security import get_current_user

router = APIRouter(prefix="/predict", tags=["prediction"])

@router.post("/", response_model=PredictionResponse)
def predict_sales(request: PredictionRequest, current_user: str = Depends(get_current_user)):
    try:
        predicted_profit = ml_service.predict(request)
        return PredictionResponse(predicted_sales_profit=predicted_profit)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
