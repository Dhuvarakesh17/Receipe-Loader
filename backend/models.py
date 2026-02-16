from pydantic import BaseModel
from typing import Dict, Any, Optional

class Recipe(BaseModel):
    cuisine: str
    title: str
    rating: Optional[float] = None
    prep_time: Optional[int] = None
    cook_time: Optional[int] = None
    total_time: Optional[int] = None
    description: str
    nutrients: Dict[str, Any]
    serves: str