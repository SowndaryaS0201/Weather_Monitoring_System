import "./Highlights.css";
import { FaTint, FaWind, FaTemperatureHigh } from "react-icons/fa";

function Highlights({ weather }) {
  if (!weather) return null;

  const items = [
    { icon: <FaTint />, title: "Humidity", value: weather.humidity != null ? `${weather.humidity}%` : "--" },
    { icon: <FaWind />, title: "Wind speed", value: weather.wind_speed != null ? `${weather.wind_speed} km/h` : "--" },
    { icon: <FaTemperatureHigh />, title: "Feels like", value: weather.feels_like != null ? `${Math.round(weather.feels_like)}°C` : "--" },
  ];

  return <section className="highlights"><h2>Today’s highlights</h2><div className="highlight-grid">{items.map((item) => <div className="highlight-card" key={item.title}><div className="highlight-icon">{item.icon}</div><p>{item.title}</p><h3>{item.value}</h3></div>)}</div></section>;
}

export default Highlights;
