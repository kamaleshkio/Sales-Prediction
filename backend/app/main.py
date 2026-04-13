from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, SessionLocal
from .models import user as user_models
from .routes import auth, prediction, analytics
from .core.security import get_password_hash

# Initialize DB tables
user_models.Base.metadata.create_all(bind=engine)

# Create default test user
def create_default_user():
    db = SessionLocal()
    try:
        default_email = "admin@example.com"
        default_password = "admin"
        existing_user = db.query(user_models.User).filter(user_models.User.email == default_email).first()
        if not existing_user:
            hashed_pw = get_password_hash(default_password)
            new_user = user_models.User(email=default_email, hashed_password=hashed_pw)
            db.add(new_user)
            db.commit()
            print(f"Default user created! Email: {default_email} | Password: {default_password}")
    finally:
        db.close()

create_default_user()

app = FastAPI(title="Zudio Sales Prediction API")

# Setup CORS
origins = [
    "http://localhost:5173", # Vite dev server
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(prediction.router)
app.include_router(analytics.router)

@app.get("/")
def root():
    return {"message": "Welcome to Zudio Sales Prediction API"}
