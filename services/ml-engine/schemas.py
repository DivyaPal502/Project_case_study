from pydantic import BaseModel, Field
from typing import Optional, Literal

# 🧠 Model Input Schema matching model_interface.md
class PropertyFeatures(BaseModel):
    property_type: Literal["SFH", "Condo"] = Field(..., description="Type of property: SFH or Condo")
    lot_area: int = Field(..., description="Lot area in sq ft (required for SFH)")
    building_area: int = Field(..., description="Building area in sq ft (required for Condo)")
    bedrooms: int = Field(..., ge=0, description="Number of bedrooms")
    bathrooms: int = Field(..., ge=0, description="Number of bathrooms")
    year_built: int = Field(..., ge=1800, le=2030, description="Year the property was built")
    has_pool: bool = Field(..., description="Does the property have a pool?")
    has_garage: bool = Field(..., description="Does the property have a garage?")
    school_rating: int = Field(..., ge=1, le=10, description="School rating from 1 to 10")

class PropertyRequest(BaseModel):
    address: str = Field(..., min_length=5, description="Full address of the property")

class ComparisonRequest(BaseModel):
    address_1: str = Field(..., min_length=5)
    address_2: str = Field(..., min_length=5)

class PredictionResult(BaseModel):
    address: str
    features: PropertyFeatures
    estimated_price: float
    currency: str = "USD"
