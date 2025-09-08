from pydantic import BaseModel


from typing import Optional


class EmployeeBase(BaseModel):
    name: str
    role: str
    email: Optional[str] = None
    phone: Optional[str] = None


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(EmployeeBase):
    pass


class EmployeeOut(EmployeeBase):
    id: int

    class Config:
        orm_mode = True
