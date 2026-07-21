import "./Forecast.css";

function Forecast({ forecast }) {
  if (!Array.isArray(forecast) || forecast.length === 0) return null;

  const iconForCode = (code) => {
    if ([0, 1].includes(code)) return "☀️";
    if ([2, 3].includes(code)) return "☁️";
    if ([45, 48].includes(code)) return "🌫️";
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "🌧️";
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️";
    if ([95, 96, 99].includes(code)) return "⛈️";
    return "🌤️";
  };

  const temperature = (value) => Number.isFinite(Number(value)) ? `${Math.round(Number(value))}°` : "--";
  const date = (value) => {
    const parsed = new Date(`${value}T00:00:00`);
    return Number.isNaN(parsed.getTime()) ? value || "--" : new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short" }).format(parsed);
  };

  return (
    <section className="forecast">
      <h2>7-Day Forecast</h2>
      <div className="forecast-row">
        {forecast.map((day, index) => (
          <article className="forecast-card" key={day.date || index}>
            <h4>{date(day.date)}</h4>
            <p className="forecast-icon" aria-label="Weather condition">
              {iconForCode(day.weather_code)}
            </p>
            <p><strong>High {temperature(day.max_temp)}</strong></p>
            <p>Low {temperature(day.min_temp)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Forecast;
