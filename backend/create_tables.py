# backend/create_tables.py
from database import Base, engine

# Import all model modules so they are registered with SQLAlchemy's Base
from models import customer, employee, inventory, manufacturing, order, user, vendor

Base.metadata.create_all(bind=engine)
print("All tables created successfully.")
