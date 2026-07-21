from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime
from datetime import datetime

from database.database import Base


class History(Base):
    __tablename__ = "history"

    id = Column(Integer, primary_key=True, index=True)

    timestamp = Column(DateTime, default=datetime.utcnow)

    city_name = Column(String, nullable=False)

    temperature = Column(Float, nullable=False)

    condition = Column(String, nullable=False)

    alert_triggered = Column(Boolean, default=False)