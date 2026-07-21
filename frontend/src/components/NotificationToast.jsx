import "./NotificationToast.css";

function NotificationToast({ notifications, onDismiss }) {
  if (!notifications.length) return null;

  return (
    <div className="notification-stack" aria-live="assertive">
      {notifications.map((notification) => (
        <aside className="notification-toast" key={notification.id} role="alert">
          <span className="notification-icon" aria-hidden="true">⚠️</span>
          <div>
            <strong>Weather alert for {notification.city}</strong>
            <p>{notification.message}</p>
          </div>
          <button
            type="button"
            className="notification-close"
            onClick={() => onDismiss(notification.id)}
            aria-label="Dismiss weather alert"
          >
            ×
          </button>
        </aside>
      ))}
    </div>
  );
}

export default NotificationToast;
