from pymongo import MongoClient
import dotenv
import os

dotenv.load_dotenv()

db_client = MongoClient(os.getenv('MONGO_URI'))
db=db_client['US_Recipes']
collection=db['recipes']