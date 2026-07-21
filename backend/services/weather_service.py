import httpx

WEATHER_URL = "https://api.open-meteo.com/v1/forecast"


async def get_weather(latitude: float, longitude: float):
    """
    Fetch current weather data.
    """

    params = {
        "latitude": latitude,
        "longitude": longitude,
        "current": [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "weather_code",
            "wind_speed_10m",
            "precipitation",
            "surface_pressure",
            "visibility",
        ],
        "timezone": "auto",
    }

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(
                WEATHER_URL,
                params=params
            )

        response.raise_for_status()

        return response.json()

    except httpx.RequestError:
        return None

    except httpx.HTTPStatusError:
        return None


async def get_forecast(latitude: float, longitude: float):
    """
    Fetch 7-day weather forecast.
    """

    params = {
        "latitude": latitude,
        "longitude": longitude,
        "daily": [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
        ],
        "timezone": "auto",
    }

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(
                WEATHER_URL,
                params=params
            )

        response.raise_for_status()

        return response.json()

    except httpx.RequestError:
        return None

    except httpx.HTTPStatusError:
        return None
