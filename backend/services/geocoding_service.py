import httpx

GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"


async def get_coordinates(city: str):
    """
    Fetch latitude and longitude for a given city.
    """

    params = {
        "name": city,
        "count": 1,
        "language": "en",
        "format": "json"
    }

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(GEOCODING_URL, params=params)

        response.raise_for_status()

        data = response.json()

        if "results" not in data:
            return None

        place = data["results"][0]

        return {
            "city": place["name"],
            "country": place["country"],
            "latitude": place["latitude"],
            "longitude": place["longitude"]
        }

    except httpx.RequestError:
        return None

    except httpx.HTTPStatusError:
        return None