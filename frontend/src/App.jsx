import { useEffect, useState } from "react";
import "./App.css";
import api from "./services/api";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import AlertBox from "./components/AlertBox";
import HistoryTable from "./components/HistoryTable";
import NotificationToast from "./components/NotificationToast";
import TemperatureMap from "./components/TemperatureMap";

const RAIN_CONDITIONS = /drizzle|rain/i;

function alertMessagesFromRecord(record) {
  if (!record?.alert_triggered) return [];

  const messages = [];
  if (Number(record.temperature) > 30) messages.push("Alert: Extreme heat detected!");
  if (RAIN_CONDITIONS.test(record.condition || "")) messages.push("Alert: Bring an umbrella!");
  return messages.length ? messages : ["Alert: A weather threshold has been reached."];
}

function App() {
  const [forecast, setForecast] = useState([]);
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [theme, setTheme] = useState(() => localStorage.getItem("weather-theme") || "dark");

  const savedAlerts = history.flatMap((record) =>
    alertMessagesFromRecord(record).map((message, index) => ({
      id: `${record.id}-${index}`,
      city: record.city_name || "Unknown city",
      message,
    }))
  );

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      localStorage.setItem("weather-theme", nextTheme);
      return nextTheme;
    });
  };

  const searchWeather = async (city) => {
  const place = encodeURIComponent(city.trim());
  setIsLoading(true);
  setError("");
  try {
    const [weatherResponse, forecastResponse] = await Promise.all([
      api.get(`/weather/current/${place}`),
      api.get(`/weather/forecast/${place}`),
    ]);
    setWeather(weatherResponse.data);
    setForecast(forecastResponse.data.forecast ?? []);
    const updatedHistory = await loadHistory();
    const newestRecord = updatedHistory[0];
    const storedAlerts = alertMessagesFromRecord(newestRecord);
    setNotifications(storedAlerts.map((message, index) => ({
      id: `${newestRecord?.id ?? Date.now()}-${index}`,
      city: newestRecord?.city_name || weatherResponse.data.city,
      message,
    })));
  } catch (err) {
    console.error("Unable to load weather data:", err);
    setWeather(null);
    setForecast([]);
    setError(err.response?.data?.detail || "Unable to load weather data. Please try again.");
  } finally {
    setIsLoading(false);
  }
};

  const loadHistory = async () => {
    try {
      const response = await api.get("/history");
      const records = response.data.history ?? [];
      setHistory(records);
      return records;
    } catch (err) {
      console.error("Unable to load search history:", err);
      return [];
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

 return (

<div className={`app ${theme === "light" ? "light-mode" : "dark-mode"}`}>

<Navbar alerts={savedAlerts} theme={theme} onToggleTheme={toggleTheme} />

<NotificationToast
  notifications={notifications}
  onDismiss={(id) => setNotifications((current) => current.filter((notification) => notification.id !== id))}
/>

<div className="container">

<SearchBar onSearch={searchWeather} />

{isLoading && <p className="status-message">Fetching the latest weather…</p>}
{error && <p className="status-message status-error">{error}</p>}

<div className="weather-layout">
  <WeatherCard weather={weather} />
  <TemperatureMap weather={weather} />
</div>

<Forecast forecast={forecast} />

<AlertBox alerts={weather?.alerts} />

<HistoryTable history={history} />

</div>

</div>

);
}

export default App;
