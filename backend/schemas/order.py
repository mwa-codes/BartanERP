from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class OrderBase(BaseModel):
    customer_id: int
    product: str
    quantity: int
    price: float
    status: str
    order_date: Optional[datetime] = None


class OrderCreate(OrderBase):
    pass


class OrderUpdate(OrderBase):
    pass


class OrderOut(OrderBase):
    id: int

    class Config:
        orm_mode = True
