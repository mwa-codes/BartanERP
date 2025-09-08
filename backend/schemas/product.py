from pydantic import BaseModel
from typing import Optional


class ProductBase(BaseModel):
    name: str
    sku: Optional[str] = None
    price: Optional[float] = None
    description: Optional[str] = None
    composition: Optional[str] = None
    weight: Optional[float] = None
    weight_unit: Optional[str] = 'kg'
    # e.g. 'finished', 'raw', 'consumable', etc.
    category: Optional[str] = None
    unit: Optional[str] = None  # e.g. 'kg', 'pcs', etc.


class ProductCreate(ProductBase):
    pass


class ProductUpdate(ProductBase):
    pass


class ProductOut(ProductBase):
    id: int

    class Config:
        orm_mode = True
