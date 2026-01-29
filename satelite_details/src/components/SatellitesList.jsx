import "./SatellitesList.css";

function SatellitesList({ satellites, selected, onToggle, focused, onFocus, isOpen, onClose }) {
  return (
    <div className={`satellites-list ${isOpen ? "open" : "closed"}`}>
      <div className="list-header">
        <h3>Satellites ({selected.length})</h3>
        <button 
          className="close-button" 
          onClick={onClose}
          title="Close satellite list"
        >
          ✕
        </button>
      </div>

      <div className="list-container">
        {satellites.map((satellite) => (
          <div
            key={satellite.id}
            className={`satellite-item ${selected.includes(satellite.id) ? "active" : ""} ${
              focused === satellite.id ? "focused" : ""
            }`}
            onClick={() => {
              onToggle(satellite.id);
            }}
            onDoubleClick={() => {
              onFocus(focused === satellite.id ? null : satellite.id);
            }}
            title={`Click to toggle, Double-click to focus on ${satellite.name}`}
          >
            <div className="satellite-icon">
              {satellite.id === "ISS" && "🛰️"}
              {satellite.id === "HUBBLE" && "🔭"}
              {satellite.id === "NOAA18" && "📡"}
            </div>

            <div className="satellite-info">
              <div className="satellite-name">{satellite.name}</div>
              <div className="satellite-desc">{satellite.description}</div>
            </div>

            <div className={`toggle-checkbox ${selected.includes(satellite.id) ? "checked" : ""}`}>
              ✓
            </div>
          </div>
        ))}
      </div>

      <div className="list-footer">
        <small>Click to toggle • Double-click to focus</small>
      </div>
    </div>
  );
}

export default SatellitesList;
