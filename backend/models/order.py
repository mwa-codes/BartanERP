from sqlalchemy import Column, Integer, String, DateTime, Float
from database import Base


class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, index=True)
    product = Column(String)
    quantity = Column(Integer)
    price = Column(Float)
    status = Column(String)
    order_date = Column(DateTime)
