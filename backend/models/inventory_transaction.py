from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base


class InventoryTransaction(Base):
    __tablename__ = "inventory_transactions"
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey('products.id'), nullable=False)
    quantity = Column(Float, nullable=False)
    unit = Column(String, nullable=True)
    # e.g. 'delivery', 'usage'
    transaction_type = Column(String, nullable=False)
    reference = Column(String, nullable=True)  # e.g. order number
    timestamp = Column(DateTime, default=datetime.utcnow)
    note = Column(String, nullable=True)

    product = relationship('Product')
