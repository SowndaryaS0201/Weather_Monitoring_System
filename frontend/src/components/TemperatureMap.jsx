import "./TemperatureMap.css";

function TemperatureMap({ weather }) {
  if (!weather || weather.latitude == null || weather.longitude == null) return null;

  const latitude = Number(weather.latitude).toFixed(4);
  const longitude = Number(weather.longitude).toFixed(4);
  const mapUrl = `https://embed.windy.com/embed2.html?lat=${latitude}&lon=${longitude}&detailLat=${latitude}&detailLon=${longitude}&zoom=6&level=surface&overlay=temp&product=ecmwf&menu=&message=true&marker=true&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=default&metricTemp=%C&radarRange=-1`;

  return (
    <section className="temperature-map" aria-label={`Temperature map for ${weather.city}`}>
      <div className="map-heading">
        <div>
          <h2>Temperature map</h2>
          <p>{weather.city}, {weather.country}</p>
        </div>
        <span>{Math.round(weather.temperature)}°C</span>
      </div>
      <iframe
        src={mapUrl}
        title={`Temperature map for ${weather.city}`}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    </section>
  );
}

export default TemperatureMap;
