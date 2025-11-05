from fastapi import FastAPI
from database import Base, engine
from auth import router as auth_router
from expense import router as expense_router
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI(title="SignUp API")

origins = [
    # React dev server default port (5173) and Vite fallback (5174) are allowed during development
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/auth", tags=["Authentication"])
app.include_router(expense_router, prefix="/expenses", tags=["Expenses"])

@app.get("/")
def root():
    return {"message": "Welcome SignUp API"}


