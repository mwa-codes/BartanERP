from sqlalchemy import Column, Integer, String, DateTime
from database import Base


class Manufacturing(Base):
    __tablename__ = "manufacturing"
    id = Column(Integer, primary_key=True, index=True)
    product = Column(String, index=True)
    quantity = Column(Integer)
    status = Column(String)
    start_time = Column(DateTime, nullable=True)
    end_time = Column(DateTime, nullable=True)
