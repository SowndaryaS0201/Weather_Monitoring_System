import "./AlertBox.css";
import { FaExclamationTriangle } from "react-icons/fa";

function AlertBox({ alerts }) {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="alert-container">
      <h2>
        <FaExclamationTriangle />
        Weather Alerts
      </h2>
      {alerts.map((alert, index) => (
        <div className="alert-card" key={index}>
          {alert}
        </div>
      ))}
    </div>
  );
}

export default AlertBox;
