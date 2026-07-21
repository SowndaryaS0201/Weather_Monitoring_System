from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database.database import get_db
from database.models import History

router = APIRouter()

@router.get("/")
def get_history(db: Session = Depends(get_db)):

    history = (
        db.query(History)
        .order_by(History.timestamp.desc())
        .all()
    )

    return {
        "total_searches": len(history),
        "history": history
    }

@router.delete("/{history_id}")
def delete_history(history_id: int, db: Session = Depends(get_db)):

    record = db.query(History).filter(
        History.id == history_id
    ).first()

    if not record:
        raise HTTPException(
            status_code=404,
            detail="History not found"
        )

    db.delete(record)
    db.commit()

    return {
        "message": "History deleted successfully"
    }

@router.delete("/")
def clear_history(db: Session = Depends(get_db)):

    db.query(History).delete()

    db.commit()

    return {
        "message": "All history deleted successfully"
    }