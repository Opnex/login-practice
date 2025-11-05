1. Create DB in MySQL
   To create the database run the below SQL in your MySQL server:
   CREATE DATABASE signup_db;
   -- optionally create a dedicated user:
   CREATE USER 'signup_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON signup_db.\* TO 'signup_user'@'localhost';
   FLUSH PRIVILEGES;

2. Backend folder & virtualenv
   Create folder backend/, then inside:
   cd backend
   python -m venv venv

# activate:

venv\Scripts\activate

Install the dependencies:
pip install -r requirements.txt

requirements.txt should include (this project uses pymysql with SQLAlchemy):
fastapi
uvicorn
sqlalchemy
pymysql
python-dotenv
passlib[bcrypt]
python-jose[cryptography]
pydantic

3. .env (backend/.env)
