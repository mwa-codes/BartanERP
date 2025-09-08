from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class InventoryTransactionBase(BaseModel):
    product_id: int
    quantity: float
    unit: Optional[str] = None
    transaction_type: str  # 'delivery', 'usage', etc.
    reference: Optional[str] = None
    note: Optional[str] = None


class InventoryTransactionCreate(InventoryTransactionBase):
    pass


class InventoryTransactionOut(InventoryTransactionBase):
    id: int
    timestamp: datetime

    class Config:
        orm_mode = True
