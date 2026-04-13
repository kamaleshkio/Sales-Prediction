from fastapi import APIRouter, Depends, HTTPException
from ..services.analytics_service import analytics_service
from ..core.security import get_current_user

router = APIRouter(prefix="/analytics", tags=["analytics"])

@router.get("/summary")
def get_analytics_summary(current_user: str = Depends(get_current_user)):
    try:
        return analytics_service.get_summary()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/forecasting")
def get_forecasting(current_user: str = Depends(get_current_user)):
    try:
        return analytics_service.get_forecasting()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/customer-patterns")
def get_customer_patterns(current_user: str = Depends(get_current_user)):
    try:
        return analytics_service.get_customer_patterns()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/budget-combo")
def get_budget_combo(budget: float, current_user: str = Depends(get_current_user)):
    try:
        return analytics_service.get_budget_combo(budget)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
