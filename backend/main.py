from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine
from model import Base
from routers import admin, users

app = FastAPI(title="E-Commerce Product Catalog")

# Allow frontend (vite dev server) to access API during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(admin.router)
app.include_router(users.router)


@app.get("/")
def home():
    return {"message": "Product Catalog API is running"}
