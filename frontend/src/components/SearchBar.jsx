import { useState } from "react";
import { FaSearch, FaLocationArrow } from "react-icons/fa";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city);
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );

          const data = await res.json();

          const detectedCity =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.state;

          if (detectedCity) {
            setCity(detectedCity);
            onSearch(detectedCity);
          }
        } catch (err) {
          console.error(err);
        }
      },
      () => {
        alert("Unable to access your location.");
      }
    );
  };

  return (
    <form className="search-container" onSubmit={handleSubmit}>
      <div className="search-box">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button type="submit">
          Search
        </button>

      </div>

      <button
        type="button"
        className="location-btn"
        onClick={useCurrentLocation}
      >
        <FaLocationArrow />
      </button>

    </form>
  );
}

export default SearchBar;