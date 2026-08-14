import { useState, useEffect } from "react";
import "./CookingTimer.css";

/**
 * Cooking Timer using useEffect + setInterval
 * Alerts at zero and cleans up properly
 */
function CookingTimer({ recipe, onClose }) {
  const initialSeconds = (recipe?.cookTime || 0) * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;

    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setRunning(false);
          // Alert when time is up
          window.alert(
            `⏰ Time's up! "${recipe.title}" is ready. Enjoy your meal!`
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup Function — prevents timer from continuing in background
    return () => clearInterval(id);
  }, [running, secondsLeft, recipe?.title]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const display = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  const progress =
    initialSeconds > 0 ? ((initialSeconds - secondsLeft) / initialSeconds) * 100 : 0;

  return (
    <div className="timer-overlay">
      <div className="timer-panel">
        <h3>Cooking: {recipe.title}</h3>
        <div className="timer-display">{display}</div>
        <div className="timer-bar">
          <div className="timer-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="timer-actions">
          {running ? (
            <button type="button" className="btn" onClick={() => setRunning(false)}>
              Pause
            </button>
          ) : (
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (secondsLeft > 0) setRunning(true);
              }}
              disabled={secondsLeft === 0}
            >
              Resume
            </button>
          )}
          <button type="button" className="btn btn-close" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookingTimer;
