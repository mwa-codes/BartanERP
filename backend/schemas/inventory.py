from pydantic import BaseModel


class InventoryBase(BaseModel):
    item_name: str
    quantity: int
    unit: str = None
    location: str = None


class InventoryCreate(InventoryBase):
    pass


class InventoryUpdate(InventoryBase):
    pass


class InventoryOut(InventoryBase):
    id: int

    class Config:
        orm_mode = True
