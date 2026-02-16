from fastapi import FastAPI, Query
from database import collection
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _parse_filter_value(value: str):
    
    if not value:
        return None, None
    
    value = value.strip()
   
    if value.startswith(">="):
        try:
            return "$gte", float(value[2:])
        except ValueError:
            return None, None
    elif value.startswith("<="):
        try:
            return "$lte", float(value[2:])
        except ValueError:
            return None, None
    elif value.startswith(">"):
        try:
            return "$gt", float(value[1:])
        except ValueError:
            return None, None
    elif value.startswith("<"):
        try:
            return "$lt", float(value[1:])
        except ValueError:
            return None, None
    else:
        try:
            return "$eq", float(value)
        except ValueError:
            return None, None

@app.get("/")
def home():
    return {"message": "This is the home page"}

@app.get("/api/recipes")
def get_receipes(page: int = 1, limit: int = 10):
    skip = (page - 1) * limit
    receipes = list(collection.find({}, {"_id": 0}).skip(skip).limit(limit))
    total = collection.count_documents({})
    totalPages = (total + limit - 1) // limit
    return {"page": page, "total": total, "totalPages": totalPages, "receipes": receipes}

@app.get("/api/recipes/search")
def search_recipes(
    title: Optional[str] = Query(None),
    cuisine: Optional[str] = Query(None),
    calories: Optional[str] = Query(None),
    total_time: Optional[str] = Query(None),
    rating: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
):
 
    query = {}
       
    if title:
        query["title"] = {"$regex": title, "$options": "i"}
    
    if cuisine:
        query["cuisine"] = {"$regex": cuisine, "$options": "i"}
    if calories:
        operator, value = _parse_filter_value(calories)
        if operator and value is not None:
            query["nutrients.calories"] = {operator: value}
    
    if total_time:
        operator, value = _parse_filter_value(total_time)
        if operator and value is not None:
            query["total_time"] = {operator: int(value)}

    if rating:
        operator, value = _parse_filter_value(rating)
        if operator and value is not None:
            query["rating"] = {operator: value}

    skip = (page - 1) * limit
    results = list(collection.find(query, {"_id": 0}).skip(skip).limit(limit))
    total = collection.count_documents(query)
    
    return {
        "page": page,
        "limit": limit,
        "total": total,
        "total_pages": (total + limit - 1) // limit,
        "recipes": results,
    }



