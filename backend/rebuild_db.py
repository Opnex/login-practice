from database import Base, engine
from models import User

print("Creating new database schema...")
Base.metadata.create_all(bind=engine)
print("✅ Done! Database rebuilt successfully.")
