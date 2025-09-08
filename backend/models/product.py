from sqlalchemy import Column, Integer, String, Float
from database import Base


class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    sku = Column(String, unique=True, index=True, nullable=True)
    price = Column(Float, nullable=True)
    description = Column(String, nullable=True)
    composition = Column(String, nullable=True)
    weight = Column(Float, nullable=True)
    weight_unit = Column(String, nullable=True)
    # e.g. 'finished', 'raw', 'consumable', etc.
    category = Column(String, nullable=True)
    unit = Column(String, nullable=True)  # e.g. 'kg', 'pcs', etc.
