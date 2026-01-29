import { useState } from "react";
import "./TimeControls.css";

function TimeControls({ viewer }) {
  const [multiplier, setMultiplier] = useState(1);

  const handleSpeedChange = (speed) => {
    viewer.clock.multiplier = speed;
    setMultiplier(speed);
  };

  const speeds = [
    { label: "1×", value: 1 },
    { label: "10×", value: 10 },
    { label: "60×", value: 60 },
    { label: "600×", value: 600 },
  ];

  return (
    <div className="time-controls">
      <div className="controls-group">
        <label>Time Speed:</label>
        <div className="button-group">
          {speeds.map((speed) => (
            <button
              key={speed.value}
              className={`speed-btn ${multiplier === speed.value ? "active" : ""}`}
              onClick={() => handleSpeedChange(speed.value)}
              title={`Set time multiplier to ${speed.label}`}
            >
              {speed.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TimeControls;
