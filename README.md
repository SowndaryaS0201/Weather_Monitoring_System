# Weather_Monitoring_System
# 🌤️ Weather Tracker

A full-stack Weather Tracker application built using **React (Vite)** for the frontend and **FastAPI** for the backend. The application provides real-time weather information, a multi-day forecast, weather alerts, and stores recent search history.

## 🚀 Features

- 🔍 Search weather by city
- 🌡️ View current temperature and weather conditions
- 📅 Multi-day weather forecast
- ⚠️ Weather alerts (when available)
- 🕒 Recent search history
- 📍 Geocoding support for city lookup
- 🎨 Modern and responsive user interface

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Axios
- CSS

### Backend
- FastAPI
- Python
- SQLite
- Open-Meteo Weather API
- Geocoding API

## 📂 Project Structure

```
Weather-Tracker/
│── backend/
│── frontend/
│── README.md
```

## ▶️ Getting Started

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs on:

```
http://127.0.0.1:8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

## 📌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/weather/forecast/{city}` | Retrieve current weather and forecast |
| GET | `/history` | Retrieve recent search history |

## 📷 Screenshots

> Add screenshots of the application here.

## 📖 Future Enhancements

- Dark/Light mode
- Air Quality Index (AQI)
- Interactive weather charts
- User authentication
- Favorite locations
- Docker deployment

## 👩‍💻 Author

**Sowndarya**
