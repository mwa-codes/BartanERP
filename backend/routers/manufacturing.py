from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.manufacturing import Manufacturing
from schemas.manufacturing import ManufacturingCreate, ManufacturingUpdate, ManufacturingOut
from typing import List

router = APIRouter(prefix="/manufacturing", tags=["manufacturing"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/", response_model=List[ManufacturingOut])
def list_processes(db: Session = Depends(get_db)):
    return db.query(Manufacturing).all()


@router.post("/", response_model=ManufacturingOut)
def create_process(process: ManufacturingCreate, db: Session = Depends(get_db)):
    db_process = Manufacturing(**process.dict())
    db.add(db_process)
    db.commit()
    db.refresh(db_process)
    return db_process


@router.put("/{process_id}", response_model=ManufacturingOut)
def update_process(process_id: int, process: ManufacturingUpdate, db: Session = Depends(get_db)):
    db_process = db.query(Manufacturing).filter(
        Manufacturing.id == process_id).first()
    if not db_process:
        raise HTTPException(
            status_code=404, detail="Manufacturing process not found")
    for key, value in process.dict(exclude_unset=True).items():
        setattr(db_process, key, value)
    db.commit()
    db.refresh(db_process)
    return db_process


@router.delete("/{process_id}")
def delete_process(process_id: int, db: Session = Depends(get_db)):
    db_process = db.query(Manufacturing).filter(
        Manufacturing.id == process_id).first()
    if not db_process:
        raise HTTPException(
            status_code=404, detail="Manufacturing process not found")
    db.delete(db_process)
    db.commit()
    return {"ok": True}
