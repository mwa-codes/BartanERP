from sqlalchemy import Column, Integer, String, Float
from database import Base


from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from database import Base


class Inventory(Base):
    __tablename__ = "inventory"
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey('products.id'), nullable=False)
    item_name = Column(String, index=True)
    quantity = Column(Float)  # Use Float for partial units
    unit = Column(String, nullable=True)
    location = Column(String, nullable=True)
    product = relationship('Product')
