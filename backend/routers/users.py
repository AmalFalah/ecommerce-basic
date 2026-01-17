from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import SessionLocal
from model import Product

router = APIRouter(prefix="/user", tags=["User"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/products")
def view_products(db: Session = Depends(get_db)):
    return db.query(Product).all()
