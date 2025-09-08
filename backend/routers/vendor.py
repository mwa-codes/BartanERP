from fastapi import APIRouter

router = APIRouter(prefix="/vendors", tags=["vendors"])


@router.get("/")
def list_vendors():
    return []
