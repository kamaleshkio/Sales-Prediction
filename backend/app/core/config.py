from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Zudio Sales Prediction System"
    SECRET_KEY: str = "super_secret_jwt_key_to_be_replaced_in_production_123"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 days
    DATABASE_URL: str = "sqlite:///./zudio.db"

    class Config:
        env_file = ".env"

settings = Settings()
