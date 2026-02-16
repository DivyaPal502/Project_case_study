from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from schemas import PropertyRequest, PropertyFeatures, PredictionResult, ComparisonRequest
from mock_service import MockPropertyService
from core_model import get_prediction_model, ComplexTrapModelRenamed
import sys

# -------------------------------------------------------------------------
# Setup & Configuration
# -------------------------------------------------------------------------

# Ensure class is available in __main__ for pickle compatibility if run directly
setattr(sys.modules['__main__'], 'ComplexTrapModelRenamed', ComplexTrapModelRenamed)

app = FastAPI(
    title="Property Comparison & Price Prediction API",
    description="FAANG-grade backend for Agent Mira Case Study",
    version="2.0.0"
)

# Enable CORS for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify valid domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------------------------------
# Endpoints
# -------------------------------------------------------------------------

@app.get("/")
def health_check():
    return {"status": "ok", "message": "Backend is running flawlessly 🚀"}

@app.post("/predict", response_model=PredictionResult)
async def predict_property_price(
    request: PropertyRequest,
    model: ComplexTrapModelRenamed = Depends(get_prediction_model)
):
    """
    1. Scrape (Mock) property features from address.
    2. Convert features to dictionary for model.
    3. Predict price.
    """
    try:
        # 1. Get deterministic mock data
        features = MockPropertyService.scrape_property(request.address)
        
        # 2. Prepare data for model
        input_data = features.model_dump()
        
        # 3. Predict
        predicted_price = model.predict(input_data)
        
        return PredictionResult(
            address=request.address,
            features=features,
            estimated_price=predicted_price
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.post("/compare")
async def compare_properties(
    request: ComparisonRequest,
    model: ComplexTrapModelRenamed = Depends(get_prediction_model)
):
    """
    Compare two properties by running prediction on both.
    """
    # Simply reuse the logic from predict functionality
    try:
        # Property 1
        feat1 = MockPropertyService.scrape_property(request.address_1)
        price1 = model.predict(feat1.model_dump())
        
        # Property 2
        feat2 = MockPropertyService.scrape_property(request.address_2)
        price2 = model.predict(feat2.model_dump())
        
        return {
            "property_1": {
                "address": request.address_1,
                "features": feat1,
                "estimated_price": price1
            },
            "property_2": {
                "address": request.address_2,
                "features": feat2,
                "estimated_price": price2
            },
            "price_difference": abs(price1 - price2),
            "better_value": "Property 1" if price1 < price2 else "Property 2" # Simple heuristic
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Comparison failed: {str(e)}")
