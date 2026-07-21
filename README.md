# 🌤️ Weather Tracker

A full-stack Weather Tracker application built using **React (Vite)** and **FastAPI**. The application allows users to search for weather information by city, view current weather conditions, check forecasts, and manage search history through RESTful APIs.

---

## 🚀 Features

- 🔍 Search weather by city
- 🌡️ Current weather information
- 📅 Multi-day weather forecast
- 📍 Geocode city names into coordinates
- 🕒 View recent search history
- 🗑️ Delete individual history records
- 🧹 Clear all search history
- 📱 Responsive and user-friendly interface

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Axios
- HTML
- CSS
- JavaScript

### Backend
- FastAPI
- Python
- SQLite
- Open-Meteo API
- Geocoding API

---

## 📂 Project Structure

```
Weather-Tracker/
│
├── backend/
├── frontend/
├── README.md
└── requirements.txt
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/<your-username>/weather-tracker.git
cd weather-tracker
```

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend:

```
http://127.0.0.1:8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```
http://localhost:5173
```

---

## 📌 REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/weather/geocode/{city}` | Retrieve latitude and longitude of a city |
| GET | `/weather/current/{city}` | Fetch current weather details |
| GET | `/weather/forecast/{city}` | Fetch weather forecast |
| GET | `/history/` | Retrieve search history |
| DELETE | `/history/` | Clear all search history |
| DELETE | `/history/{history_id}` | Delete a specific history record |

---
<img width="842" height="490" alt="image" src="https://github.com/user-attachments/assets/bed4ce4e-9d02-4a43-8be0-dcc94ac3319c" />
<img width="842" height="490"  alt="image" src="https://github.com/user-attachments/assets/fee202ca-27e5-4683-8c1e-33179e602d73" />
<img width="842" height="490"  alt="image" src="https://github.com/user-attachments/assets/1500c6e1-9c44-434c-9dee-0aa7fca438f2" />
<img width="842" height="490"  alt="image" src="https://github.com/user-attachments/assets/8f617da6-bd3b-4973-bd1c-bf1ace33a5ce" />





## 🎯 Future Enhancements

- User Authentication
- Favorite Cities
- Air Quality Index (AQI)
- Weather Maps
- Hourly Forecast
- Dark/Light Theme
- Docker Deployment

---

## 👩‍💻 Author

**Sowndarya**
