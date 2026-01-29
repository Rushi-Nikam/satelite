import { useState } from "react";
import CesiumViewer from "./components/CesiumViewer";
import SatelliteEntity from "./components/SatelliteEntity";
import OrbitPath from "./components/Orbitpath";
import SatellitesList from "./components/SatellitesList";
import TimeControls from "./components/TimeControls";
import { useSatellites } from "./hooks/useSatellitesData";
import "./App.css";

function App() {
  const { satellites, loading, error } = useSatellites();
  const [selectedSatellites, setSelectedSatellites] = useState([]);
  const [focusedSatellite, setFocusedSatellite] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Auto-select all satellites on load
  if (satellites.length > 0 && selectedSatellites.length === 0) {
    setSelectedSatellites(satellites.map(s => s.id));
  }

  if (loading) {
    return (
      <div className="loading">
        <p>Loading satellite data...</p>
      </div>
    );
  }

  if (error) {
    console.warn("Error loading satellites:", error);
  }

  const visibleSatellites = satellites.filter(s => selectedSatellites.includes(s.id));

  return (
    <div className="app">
      <div className="header">
        <button 
          className="menu-button" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          title="Toggle satellite list"
        >
          ☰
        </button>
        <h1>Digital Twin</h1>
      </div>

      <CesiumViewer>
        {(viewer) => (
          <>
            <TimeControls viewer={viewer} />
            {visibleSatellites.map((satellite) => (
              <div key={satellite.id}>
                <SatelliteEntity
                  viewer={viewer}
                  satellite={satellite}
                  focused={focusedSatellite === satellite.id}
                />
                <OrbitPath
                  viewer={viewer}
                  satellite={satellite}
                  visible={true}
                  dashed={true}
                />
              </div>
            ))}
          </>
        )}
      </CesiumViewer>

      <SatellitesList
        satellites={satellites}
        selected={selectedSatellites}
        onToggle={(id) => {
          setSelectedSatellites((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
          );
        }}
        focused={focusedSatellite}
        onFocus={setFocusedSatellite}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}

export default App;
