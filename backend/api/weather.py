from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from services.geocoding_service import get_coordinates
from services.weather_service import get_weather, get_forecast
from services.alert_service import generate_alerts

from utils.weather_codes import WEATHER_CODES

from database.database import get_db
from database.models import History

router = APIRouter()


@router.get("/geocode/{city}")
async def geocode(city: str):

    result = await get_coordinates(city)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="City not found"
        )

    return result


@router.get("/current/{city}")
async def current_weather(
    city: str,
    db: Session = Depends(get_db)
):

    location = await get_coordinates(city)

    if location is None:
        raise HTTPException(
            status_code=404,
            detail="City not found"
        )

    weather = await get_weather(
        location["latitude"],
        location["longitude"]
    )

    if weather is None:
        raise HTTPException(
            status_code=500,
            detail="Weather API unavailable"
        )

    current = weather["current"]

    condition = WEATHER_CODES.get(
        current["weather_code"],
        "Unknown"
    )

    alerts = generate_alerts(
        current["temperature_2m"],
        current["weather_code"],
        current["wind_speed_10m"]
    )

    history = History(
        city_name=location["city"],
        temperature=current["temperature_2m"],
        condition=condition,
        alert_triggered=len(alerts) > 0
    )

    db.add(history)
    db.commit()

    return {
        "city": location["city"],
        "country": location["country"],
        "latitude": location["latitude"],
        "longitude": location["longitude"],
        "temperature": current["temperature_2m"],
        "humidity": current["relative_humidity_2m"],
        "feels_like": current["apparent_temperature"],
        "wind_speed": current["wind_speed_10m"],
        "precipitation": current["precipitation"],
        "pressure": current["surface_pressure"],
        "visibility": current["visibility"],
        "condition": condition,
        "alerts": alerts
    }

@router.get("/forecast/{city}")
async def forecast(city: str):

    location = await get_coordinates(city)

    if location is None:
        raise HTTPException(
            status_code=404,
            detail="City not found"
        )

    forecast = await get_forecast(
        location["latitude"],
        location["longitude"]
    )

    if forecast is None:
        raise HTTPException(
            status_code=500,
            detail="Forecast unavailable"
        )

    daily = forecast["daily"]

    result = []

    for i in range(len(daily["time"])):

        result.append({

            "date": daily["time"][i],

            "max_temp": daily["temperature_2m_max"][i],

            "min_temp": daily["temperature_2m_min"][i],

            "weather_code": daily["weather_code"][i]

        })

    return {

        "city": location["city"],

        "forecast": result

    }
