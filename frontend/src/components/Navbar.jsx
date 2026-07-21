import { useState } from "react";
import "./Navbar.css";
import { FaBell, FaCloudSun, FaMoon, FaSun } from "react-icons/fa";

function Navbar({ alerts, theme, onToggleTheme }) {
  const [isAlertPanelOpen, setIsAlertPanelOpen] = useState(false);
  const now = new Date();
  const date = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <nav className={`navbar ${theme === "light" ? "navbar-light" : ""}`}>
      <div className="logo">
        <FaCloudSun className="logo-icon" />
        <div>
          <h2>Weather Dashboard</h2>
          <p>{date}</p>
        </div>
      </div>

      <div className="nav-right">
        <span>{time}</span>
        <div className="notification-menu">
          <button
            type="button"
            className="nav-icon-button"
            onClick={() => setIsAlertPanelOpen((open) => !open)}
            aria-label="Show saved weather alerts"
            aria-expanded={isAlertPanelOpen}
          >
            <FaBell />
            {alerts.length > 0 && <span className="alert-count">{alerts.length}</span>}
          </button>
          {isAlertPanelOpen && (
            <div className="alert-menu" role="status">
              <strong>Saved weather alerts</strong>
              {alerts.length === 0 ? (
                <p>No saved weather alerts yet.</p>
              ) : (
                <ul>
                  {alerts.map((alert) => <li key={alert.id}>{alert.city}: {alert.message}</li>)}
                </ul>
              )}
            </div>
          )}
        </div>
        <button
          type="button"
          className="nav-icon-button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <FaMoon /> : <FaSun />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
