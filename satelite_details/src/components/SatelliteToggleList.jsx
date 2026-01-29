const ALL = ["ISS", "NOAA-19", "Hubble"];

export default function SatelliteToggleList({ active, setActive }) {
  const toggle = (sat) => {
    setActive((prev) =>
      prev.includes(sat)
        ? prev.filter((s) => s !== sat)
        : [...prev, sat]
    );
  };

  return (
    <div style={{ position: "absolute", top: 10, left: 10 }}>
      {ALL.map((sat) => (
        <label key={sat}>
          <input
            type="checkbox"
            checked={active.includes(sat)}
            onChange={() => toggle(sat)}
          />
          {sat}
        </label>
      ))}
    </div>
  );
}
