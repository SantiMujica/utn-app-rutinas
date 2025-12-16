from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # La consigna pide endpoints como /api/rutinas, así que ajustamos el prefijo
    API_V1_STR: str = "/api"
    PROJECT_NAME: str = "Sistema de Gestión de Rutinas"
    
    # Esta variable se sobreescribe con lo que tengas en tu archivo .env
    DATABASE_URL: str

    class Config:
        # Indica que lea el archivo .env desde la raíz del proyecto
        env_file = ".env"
        case_sensitive = True

settings = Settings()