import "./SatelliteSelector.css";

function SatelliteSelector({ satellites, selected, onChange }) {
  return (
    <div className="satellite-selector">
      <label htmlFor="sat-select">Select Satellite:</label>
      <select
        id="sat-select"
        onChange={(e) => onChange(e.target.value)}
        value={selected}
        className="selector-dropdown"
      >
        {satellites.map((sat) => (
          <option key={sat.id} value={sat.id}>
            {sat.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SatelliteSelector;
