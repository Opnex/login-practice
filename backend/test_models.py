from database import engine, Base
from models import User

print("Creating all tables for authentication (users)...")

Base.metadata.create_all(bind=engine)

print("Tables created successfully in MySQL!")