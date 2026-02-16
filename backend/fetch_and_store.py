from database import collection
from models import Recipe
import json

def fetch_and_store():
    with open(r".\data\US_recipes_null.json", 'r') as f:
        data = json.load(f)
        for recipe_data in data.values():
            try:
                if recipe_data.get("title"):  
                    recipe = Recipe(**recipe_data)
                    collection.insert_one(recipe.dict())
                    print(f"Inserted: {recipe_data.get('title')}")
            except Exception as e:
                print(f"Skipped the Recipe") 

if __name__ == "__main__":
    fetch_and_store()
 



