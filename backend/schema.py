from pydantic import BaseModel


class ProductCreate(BaseModel):
    name: str
    description: str
    price: int
    stock: int


class ProductUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    price: int | None = None
    stock: int | None = None
