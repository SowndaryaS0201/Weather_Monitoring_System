def generate_alerts(temperature, weather_code, wind_speed):
    alerts = []

    if temperature > 30:
        alerts.append("Alert: Extreme heat detected!")

    # Open-Meteo weather codes for drizzle, rain, and rain showers.
    if weather_code in [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82]:
        alerts.append("Alert: Bring an umbrella!")

    return alerts
