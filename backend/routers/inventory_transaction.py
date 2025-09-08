from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.inventory_transaction import InventoryTransaction
from models.product import Product
from models.inventory import Inventory
from schemas.inventory_transaction import InventoryTransactionCreate, InventoryTransactionOut
from typing import List

router = APIRouter(prefix="/inventory-transactions",
                   tags=["inventory-transactions"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/delivery", response_model=InventoryTransactionOut)
def deliver_item(txn: InventoryTransactionCreate, db: Session = Depends(get_db)):
    # Check product exists
    product = db.query(Product).filter(Product.id == txn.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    # Check inventory exists
    inventory = db.query(Inventory).filter(
        Inventory.product_id == txn.product_id).first()
    if not inventory or inventory.quantity < txn.quantity:
        raise HTTPException(
            status_code=400, detail="Not enough stock for delivery")
    # Create transaction
    db_txn = InventoryTransaction(
        product_id=txn.product_id,
        quantity=txn.quantity,
        unit=txn.unit or product.unit,
        transaction_type='delivery',
        reference=txn.reference,
        note=txn.note
    )
    db.add(db_txn)
    # Update inventory
    inventory.quantity -= txn.quantity
    db.commit()
    db.refresh(db_txn)
    return db_txn


@router.get("/", response_model=List[InventoryTransactionOut])
def list_transactions(db: Session = Depends(get_db)):
    return db.query(InventoryTransaction).all()
