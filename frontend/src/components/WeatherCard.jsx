import "./WeatherCard.css";
import { FaCloudRain, FaEye, FaTemperatureHigh, FaTint, FaWater, FaWind } from "react-icons/fa";

function WeatherCard({ weather }) {
  if (!weather) return null;

  const getIcon = (condition = "") => {
    const value = condition.toLowerCase();
    if (value.includes("rain") || value.includes("drizzle")) return "🌧️";
    if (value.includes("cloud") || value.includes("overcast") || value.includes("fog")) return "☁️";
    if (value.includes("storm") || value.includes("thunder")) return "⛈️";
    if (value.includes("snow")) return "❄️";
    if (value.includes("clear") || value.includes("sun")) return "☀️";
    return "🌤️";
  };

  const metric = (icon, label, value) => (
    <div className="info-box" key={label}>
      {icon}<div><span>{label}</span><strong>{value}</strong></div>
    </div>
  );

  return (
    <section className="weather-card" aria-label="Current weather">
      <div className="weather-left">
        <div className="weather-icon">{getIcon(weather.condition)}</div>
        <div>
          <h1 className="temperature">{weather.temperature != null ? `${Math.round(weather.temperature)}°` : "--"}</h1>
          <h2 className="city">{weather.city}, {weather.country}</h2>
          <p className="condition">{weather.condition || "Current conditions"}</p>
        </div>
      </div>
      <div className="weather-right">
        {metric(<FaTemperatureHigh />, "Feels like", weather.feels_like != null ? `${Math.round(weather.feels_like)}°C` : "--")}
        {metric(<FaTint />, "Humidity", weather.humidity != null ? `${weather.humidity}%` : "--")}
        {metric(<FaWind />, "Wind speed", weather.wind_speed != null ? `${weather.wind_speed} km/h` : "--")}
        {metric(<FaCloudRain />, "Precipitation", weather.precipitation != null ? `${weather.precipitation} mm` : "--")}
        {metric(<FaEye />, "Visibility", weather.visibility != null ? `${(weather.visibility / 1000).toFixed(1)} km` : "--")}
        {metric(<FaWater />, "Pressure", weather.pressure != null ? `${Math.round(weather.pressure)} hPa` : "--")}
      </div>
    </section>
  );
}

export default WeatherCard;
