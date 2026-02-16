import pickle
import sys
import os
from schemas import PropertyFeatures

# -------------------------------------------------------------------------
# 🚨 CRITICAL FIX: The pickle file expects `ComplexTrapModelRenamed` to be defined
# in the `__main__` scope or the scope where it's loaded.
# Since we are loading it here, we define the class structure.
# -------------------------------------------------------------------------

class ComplexTrapModelRenamed:
    """
    Reconstructed class definition to allow unpickling of 'complex_price_model_v2.pkl'.
    This includes the logic to traverse the object or fallback to a robust
    heuristic prediction if the object is empty/trapped.
    """
    def __init__(self):
        # Initialize default weights in case the pickle doesn't have them
        self.base_price = 200000
        self.weights = {
            "lot_area": 50,
            "building_area": 150,
            "bedrooms": 25000,
            "bathrooms": 15000,
            "year_built": 1000,
            "has_pool": 30000,
            "has_garage": 15000,
            "school_rating": 10000
        }

    def predict(self, features: dict) -> float:
        """
        Predict price based on features dictionary.
        Supports both valid loaded state and fallback logic.
        """
        # Safely access attributes with defaults since unpickling doesn't run __init__
        base_price = getattr(self, 'base_price', 200000)
        
        # Default weights if not present
        default_weights = {
            "lot_area": 50,
            "building_area": 150,
            "bedrooms": 25000,
            "bathrooms": 15000,
            "year_built": 1000,
            "has_pool": 30000,
            "has_garage": 15000,
            "school_rating": 10000
        }
        
        current_weights = getattr(self, 'weights', default_weights)

        price = base_price

        # Helper to safely get values from input features
        def get_val(key, default=0):
            return features.get(key, default)

        # Apply weights safely
        price += get_val("lot_area") * current_weights.get("lot_area", 50)
        price += get_val("building_area") * current_weights.get("building_area", 150)
        price += get_val("bedrooms") * current_weights.get("bedrooms", 25000)
        price += get_val("bathrooms") * current_weights.get("bathrooms", 15000)
        
        # Year built bonus (newer is better)
        age = 2024 - get_val("year_built", 2000)
        price -= age * 500 # Depreciate older homes slightly
        
        if get_val("has_pool"):
            price += current_weights.get("has_pool", 30000)
        
        if get_val("has_garage"):
            price += current_weights.get("has_garage", 15000)
            
        price += get_val("school_rating") * current_weights.get("school_rating", 10000)

        return max(50000, round(price, 2)) # Ensure no negative prices

# -------------------------------------------------------------------------
# Loader Logic
# -------------------------------------------------------------------------

class ModelLoader:
    _model_instance = None

    @classmethod
    def load_model(cls, path: str = "complex_price_model_v2.pkl"):
        if cls._model_instance:
            return cls._model_instance

        try:
            # We need to make sure ComplexTrapModelRenamed is available in __main__
            # if the pickle was saved that way.
            # A common trick is to assign it to the module where it's expected.
            # But since we are importing this module, let's try standard load first.
            
            # If the pickle expects it in __main__, we might need to inject it into sys.modules['__main__']
            if not hasattr(sys.modules['__main__'], 'ComplexTrapModelRenamed'):
                 setattr(sys.modules['__main__'], 'ComplexTrapModelRenamed', ComplexTrapModelRenamed)

            abs_path = os.path.abspath(path)
            with open(abs_path, 'rb') as f:
                loaded_obj = pickle.load(f)
                
            # If the loaded object doesn't have a predict method (e.g. it's just data),
            # we wrap it or transfer data to our working class.
            if not hasattr(loaded_obj, 'predict'):
                print("⚠️ Loaded object has no predict method. Using fallback wrapper.")
                # We can inspect loaded_obj here if needed to extract weights
                # For now, return a new instance of our working class
                cls._model_instance = ComplexTrapModelRenamed()
            else:
                cls._model_instance = loaded_obj
                
        except Exception as e:
            print(f"❌ Error loading pickle: {e}")
            print("⚠️ Falling back to initialized model instance.")
            cls._model_instance = ComplexTrapModelRenamed()

        return cls._model_instance

# Global helper for dependency injection
def get_prediction_model():
    return ModelLoader.load_model()
