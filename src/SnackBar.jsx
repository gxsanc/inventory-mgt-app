import { useEffect } from "react";

// type: "success" or "error"
function Snackbar({ type, message, onClose }) {
  // Auto-hide the snackbar after 3 seconds
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer); // cleanup if it closes early
  }, [onClose]);

  if (type === "error") {
    return (
      <div className="snackbar snackbar-error">
        <span className="snackbar-icon">⚠️</span>
        <div>
          <strong>Something went wrong</strong>
          <p>{message}</p>
        </div>
        <button className="snackbar-close" onClick={onClose}>
          ✕
        </button>
      </div>
    );
  }

  return (
    <div className="snackbar snackbar-success">
      <strong>{message}</strong>
      <span className="snackbar-icon">✔️</span>
    </div>
  );
}

export default Snackbar;
