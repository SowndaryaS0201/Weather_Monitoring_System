from fastapi import FastAPI

from database.database import engine
from database.models import Base

from api.weather import router as weather_router
from api.history import router as history_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Mini Weather Tracker API",
    description="Backend API for the Weather Tracker project",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    history_router,
    prefix="/history",
    tags=["History"]
)

Base.metadata.create_all(bind=engine)

app.include_router(weather_router, prefix="/weather", tags=["Weather"])

@app.get("/")
def home():
    return {
        "message": "Welcome to the Mini Weather Tracker API!"
    }


@app.get("/health")
def health():
    return {
        "status": "Server is running successfully!"
    }
