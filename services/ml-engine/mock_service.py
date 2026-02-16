import random
import hashlib
from schemas import PropertyFeatures

class MockPropertyService:
    """
    Generates deterministic 'mock' property data based on the address string.
    This simulates a scraping service by returning consistent data for the same address.
    """

    @staticmethod
    def _get_seed_from_address(address: str) -> int:
        """Generate a deterministic integer seed from an address string."""
        hash_object = hashlib.md5(address.lower().strip().encode())
        return int(hash_object.hexdigest(), 16) % (2**32)

    @classmethod
    def scrape_property(cls, address: str) -> PropertyFeatures:
        seed = cls._get_seed_from_address(address)
        rng = random.Random(seed)

        # Determine Property Type
        prop_type = rng.choice(["SFH", "Condo"])

        # Generate Features based on realistic ranges
        bedrooms = rng.randint(1, 6)
        # Bathrooms usually correlate slightly with bedrooms
        bathrooms = rng.randint(1, bedrooms + 1)
        
        year_built = rng.randint(1950, 2024)
        
        has_pool = rng.choice([True, False])
        has_garage = rng.choice([True, False])
        school_rating = rng.randint(2, 10)

        # Area calculations
        if prop_type == "SFH":
            lot_area = rng.randint(3000, 15000)
            building_area = 0 # As per requirements, building_area is for Condo
            # Logic adjustment: SFH usually has building area too, but model interface specifically lays out this logic.
            # We will follow the interface strictly: "Used only if property_type == 'SFH'" -> lot_area
        else:
            lot_area = 0
            building_area = rng.randint(600, 2500)

        # Ensure we return valid data according to schema
        return PropertyFeatures(
            property_type=prop_type,
            lot_area=lot_area,
            building_area=building_area,
            bedrooms=bedrooms,
            bathrooms=bathrooms,
            year_built=year_built,
            has_pool=has_pool,
            has_garage=has_garage,
            school_rating=school_rating
        )
