from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.configuracion import settings
from app.core.database import init_db
from app.api.v1.routers import rutinas
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    lifespan=lifespan
)

# CORS
origins = ["http://localhost:5173", "http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Router de Rutinas (Prefijo /api/rutinas)
app.include_router(rutinas.router, prefix="/api/rutinas", tags=["Rutinas"])