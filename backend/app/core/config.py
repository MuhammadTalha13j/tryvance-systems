from functools import lru_cache
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT = Path(__file__).resolve().parents[3]
class Settings(BaseSettings):
    database_url: str
    test_database_url: str | None = None
    secret_key: str
    app_env: str = "development"
    public_site_url: str = "http://localhost:3000"
    model_config = SettingsConfigDict(env_file=ROOT / ".env", env_file_encoding="utf-8", extra="ignore")
@lru_cache
def get_settings() -> Settings:
    return Settings()
