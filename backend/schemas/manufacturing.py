from datetime import datetime
from pydantic import BaseModel
from typing import Optional


class ManufacturingBase(BaseModel):
    product: str
    quantity: int
    status: str
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None


class ManufacturingCreate(ManufacturingBase):
    pass


class ManufacturingUpdate(ManufacturingBase):
    pass


class ManufacturingOut(ManufacturingBase):
    id: int

    class Config:
        orm_mode = True
