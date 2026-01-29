import { useEffect, useState } from "react";
import * as Cesium from "cesium";
import "./CollisionDetector.css";

export default function CollisionVisualization({ viewer, satellites }) {
  const [collisions, setCollisions] = useState([]);
  const [destroyedSatellites, setDestroyedSatellites] = useState(new Set());
  const [countdownTimer, setCountdownTimer] = useState(null);
  const [demoActive, setDemoActive] = useState(false);
  const [tableSatellites, setTableSatellites] = useState([]);
  const [detectedCollisions, setDetectedCollisions] = useState([]);
  const [satellitesList, setSatellitesList] = useState([]);

  const COLLISION_THRESHOLD_KM = 50; // 50km for visible demo
  const CHECK_INTERVAL = 100; // Check every 100ms for smooth detection
  const DEMO_COLLISION_TIME = 10000; // 10 seconds in milliseconds
  const COLLISION_DISTANCE_KM = 1; // Alert if satellites are within 1km

  // Parse TLE data from table.txt
  const parseTLEData = (tleText) => {
    const lines = tleText.trim().split('\n');
    const parsedSatellites = [];

    for (let i = 0; i < lines.length; i += 3) {
      if (i + 2 < lines.length) {
        const nameLine = lines[i].trim();
        const tleLine1 = lines[i + 1].trim();
        const tleLine2 = lines[i + 2].trim();

        if (tleLine1.startsWith('1') && tleLine2.startsWith('2')) {
          const satelliteData = {
            name: nameLine,
            noradCatalogNumber: tleLine1.substring(2, 7).trim(),
            line1: tleLine1,
            line2: tleLine2,
            epochYear: tleLine1.substring(18, 20),
            epochDay: parseFloat(tleLine1.substring(20, 32)),
            meanMotion: parseFloat(tleLine2.substring(52, 63)),
            inclination: parseFloat(tleLine2.substring(8, 16)),
            raan: parseFloat(tleLine2.substring(17, 25)),
            eccentricity: parseFloat('0.' + tleLine2.substring(26, 33)),
            argumentOfPerigee: parseFloat(tleLine2.substring(34, 42)),
            meanAnomaly: parseFloat(tleLine2.substring(43, 51)),
          };
          parsedSatellites.push(satelliteData);
        }
      }
    }

    return parsedSatellites;
  };

  // Calculate approximate distance based on orbital parameters
  const calculateOrbitDistance = (sat1, sat2) => {
    const inclinationDiff = Math.abs(sat1.inclination - sat2.inclination);
    const raanDiff = Math.abs(sat1.raan - sat2.raan);
    const meanMotionDiff = Math.abs(sat1.meanMotion - sat2.meanMotion);

    const distance = Math.sqrt(
      inclinationDiff * inclinationDiff +
      raanDiff * raanDiff * 0.1 +
      meanMotionDiff * meanMotionDiff * 100
    );

    return distance;
  };

  // Detect collisions between satellites from table.txt
  const detectTableSatelliteCollisions = () => {
    const newCollisions = [];

    for (let i = 0; i < tableSatellites.length; i++) {
      for (let j = i + 1; j < tableSatellites.length; j++) {
        const sat1 = tableSatellites[i];
        const sat2 = tableSatellites[j];

        const orbitDistance = calculateOrbitDistance(sat1, sat2);

        if (orbitDistance < COLLISION_DISTANCE_KM * 100) {
          newCollisions.push({
            satellite1: sat1.name,
            satellite2: sat2.name,
            distance: orbitDistance.toFixed(3),
            severity: orbitDistance < 50 ? 'critical' : 'warning',
            timestamp: new Date().toISOString(),
            noradNum1: sat1.noradCatalogNumber,
            noradNum2: sat2.noradCatalogNumber,
          });
        }
      }
    }

    return newCollisions;
  };

  // Load satellites from table.txt on component mount
  useEffect(() => {
    const loadTableSatellites = async () => {
      try {
        const response = await fetch('/assets/table.txt');
        const tleText = await response.text();
        const parsed = parseTLEData(tleText);
        setTableSatellites(parsed);
        setSatellitesList(parsed);
        
        // Detect collisions in the loaded satellites
        const foundCollisions = detectTableSatelliteCollisions();
        setDetectedCollisions(foundCollisions);
      } catch (error) {
        console.error('Error loading table.txt:', error);
      }
    };

    loadTableSatellites();
  }, []);

  useEffect(() => {
    if (!viewer || !satellites || satellites.length < 5) return;

    // Start demo collision countdown - trigger immediately (0 seconds)
    startDemoCollision();

    const interval = setInterval(() => {
      detectAndVisualizeCollisions();
    }, CHECK_INTERVAL);

    return () => clearInterval(interval);
  }, [viewer, satellites]);

  const startDemoCollision = () => {
    setDemoActive(true);
    // Trigger immediately instead of waiting
    triggerDemoCollision();
  };

  const triggerDemoCollision = () => {
    const sat1 = satellites.find(s => s.id === "SAT_DEMO_1");
    const sat2 = satellites.find(s => s.id === "SAT_DEMO_2");

    if (sat1 && sat2) {
      const entity1 = viewer.entities.getById(`sat-${sat1.id}`);
      const entity2 = viewer.entities.getById(`sat-${sat2.id}`);

      if (entity1?.position && entity2?.position) {
        const pos1 = entity1.position.getValue(Cesium.JulianDate.now());
        const pos2 = entity2.position.getValue(Cesium.JulianDate.now());

        const midpoint = new Cesium.Cartesian3(
          (pos1.x + pos2.x) / 2,
          (pos1.y + pos2.y) / 2,
          (pos1.z + pos2.z) / 2
        );

        const collisionInfo = {
          sat1: sat1.name,
          sat2: sat2.name,
          distance: "0.001",
          timestamp: new Date().toLocaleTimeString(),
          midpoint: midpoint,
        };

        // Create massive explosion
        createExplosion(midpoint);
        createDebrisField(midpoint);

        // Hide satellites
        if (entity1) entity1.show = false;
        if (entity2) entity2.show = false;

        // Add collision to list
        setCollisions([collisionInfo]);
        setDestroyedSatellites(new Set([sat1.name, sat2.name]));
        setDemoActive(false);

        playCollisionSound();
      }
    }
  };

  const calculateDistance = (pos1, pos2) => {
    if (!pos1 || !pos2) return Infinity;
    const dx = pos1.x - pos2.x;
    const dy = pos1.y - pos2.y;
    const dz = pos1.z - pos2.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz) / 1000; // Convert to km
  };

  const detectAndVisualizeCollisions = () => {
    const newCollisions = [];
    const newDestroyed = new Set(destroyedSatellites);

    // Get current satellite positions
    const satPositions = satellites.map((sat) => ({
      name: sat.name,
      position: viewer.entities.getById(`sat-${sat.id}`)?.position?.getValue(
        Cesium.JulianDate.now()
      ),
      entity: viewer.entities.getById(`sat-${sat.id}`),
      id: sat.id,
    }));

    // Check all pairs for collisions
    for (let i = 0; i < satPositions.length; i++) {
      for (let j = i + 1; j < satPositions.length; j++) {
        const sat1 = satPositions[i];
        const sat2 = satPositions[j];

        if (!sat1.position || !sat2.position) continue;
        if (newDestroyed.has(sat1.name) || newDestroyed.has(sat2.name)) continue;

        const distance = calculateDistance(sat1.position, sat2.position);

        if (distance < COLLISION_THRESHOLD_KM && distance > 0) {
          const collisionInfo = {
            sat1: sat1.name,
            sat2: sat2.name,
            distance: distance.toFixed(1),
            timestamp: new Date().toLocaleTimeString(),
            midpoint: new Cesium.Cartesian3(
              (sat1.position.x + sat2.position.x) / 2,
              (sat1.position.y + sat2.position.y) / 2,
              (sat1.position.z + sat2.position.z) / 2
            ),
          };

          newCollisions.push(collisionInfo);

          // Mark satellites as destroyed
          newDestroyed.add(sat1.name);
          newDestroyed.add(sat2.name);

          // Visualize collision
          visualizeCollision(collisionInfo, sat1.entity, sat2.entity);

          // Hide destroyed satellites
          if (sat1.entity) sat1.entity.show = false;
          if (sat2.entity) sat2.entity.show = false;

          playCollisionSound();
        }
      }
    }

    if (newCollisions.length > 0) {
      setCollisions((prev) => [...prev, ...newCollisions]);
      setDestroyedSatellites(newDestroyed);
    }
  };

  const visualizeCollision = (collision, entity1, entity2) => {
    createExplosion(collision.midpoint);
    createDebrisField(collision.midpoint);
  };

  const createExplosion = (centerPosition) => {
    const explosionRadius = 200000; // 200km explosion sphere

    // Main explosion sphere
    const explosion = viewer.entities.add({
      position: centerPosition,
      ellipsoid: {
        radii: new Cesium.Cartesian3(
          explosionRadius,
          explosionRadius,
          explosionRadius
        ),
        material: Cesium.Color.RED.withAlpha(0.4),
        outline: true,
        outlineColor: Cesium.Color.ORANGERED,
        outlineWidth: 3,
      },
    });

    // Pulse effect - grow then shrink
    let radius = explosionRadius;
    let expanding = true;

    const pulseInterval = setInterval(() => {
      if (expanding) {
        radius += 50000;
        if (radius >= explosionRadius * 1.5) {
          expanding = false;
        }
      } else {
        radius -= 100000;
        if (radius <= 0) {
          clearInterval(pulseInterval);
          viewer.entities.remove(explosion);
          return;
        }
      }

      explosion.ellipsoid.radii = new Cesium.Cartesian3(radius, radius, radius);
      explosion.ellipsoid.material = Cesium.Color.RED.withAlpha(0.4 - radius / (explosionRadius * 2));
    }, 50);

    // Warning marker
    viewer.entities.add({
      position: centerPosition,
      point: {
        pixelSize: 80,
        color: Cesium.Color.RED,
        outlineColor: Cesium.Color.YELLOW,
        outlineWidth: 5,
      },
      label: {
        text: "💥 COLLISION",
        font: "bold 24px Arial",
        fillColor: Cesium.Color.RED,
        pixelOffset: new Cesium.Cartesian2(0, -50),
      },
    });
  };

  const createDebrisField = (centerPosition) => {
    const debrisCount = 50;
    const debrisRadius = 300000; // 300km debris field

    for (let i = 0; i < debrisCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const elevation = (Math.random() - 0.5) * Math.PI;
      const distance = Math.random() * debrisRadius;

      const offsetX = Math.cos(angle) * Math.cos(elevation) * distance;
      const offsetY = Math.sin(angle) * Math.cos(elevation) * distance;
      const offsetZ = Math.sin(elevation) * distance;

      const debrisPosition = new Cesium.Cartesian3(
        centerPosition.x + offsetX,
        centerPosition.y + offsetY,
        centerPosition.z + offsetZ
      );

      // Create debris particle with trail
      const debris = viewer.entities.add({
        position: debrisPosition,
        point: {
          pixelSize: Math.random() * 8 + 2,
          color: Cesium.Color.fromRandom({ alpha: 0.9 }),
          outlineColor: Cesium.Color.YELLOW,
          outlineWidth: 2,
        },
      });

      // Add polyline trail for debris
      const trail = viewer.entities.add({
        polyline: {
          positions: new Cesium.CallbackProperty(() => {
            const currentPos = debris.position.getValue(Cesium.JulianDate.now());
            return [centerPosition, currentPos];
          }, false),
          width: 2,
          material: Cesium.Color.ORANGE.withAlpha(0.6),
        },
      });

      // Fade out debris
      let opacity = 0.9;
      const fadeInterval = setInterval(() => {
        opacity -= 0.15;
        if (opacity <= 0) {
          viewer.entities.remove(debris);
          viewer.entities.remove(trail);
          clearInterval(fadeInterval);
        }
      }, 200);
    }
  };

  const playCollisionSound = () => {
    try {
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();

      // Create multiple oscillators for effect
      for (let j = 0; j < 3; j++) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800 + j * 300;
        oscillator.type = "triangle";

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
          0.01,
          audioContext.currentTime + 0.8
        );

        oscillator.start(audioContext.currentTime + j * 0.1);
        oscillator.stop(audioContext.currentTime + 0.8);
      }
    } catch (error) {
      console.log("Audio context not available");
    }
  };

  const resetCollisions = () => {
    setCollisions([]);
    setDestroyedSatellites(new Set());
    setDemoActive(false);
    setCountdownTimer(null);

    // Show all satellites again
    satellites.forEach((sat) => {
      const entity = viewer.entities.getById(`sat-${sat.id}`);
      if (entity) entity.show = true;
    });

    // Restart demo
    startDemoCollision();
  };

  return (
    <div className="collision-detector">
      <h3>⚠️ Collision Detection System</h3>

      {demoActive && countdownTimer !== null && (
        <div
          style={{
            background: "linear-gradient(135deg, #ff0000 0%, #ff6b6b 100%)",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "15px",
            textAlign: "center",
            animation: "pulse 0.5s infinite",
          }}
        >
          <div style={{ fontSize: "18px", fontWeight: "bold", color: "#fff" }}>
            ⚡ COLLISION IN PROGRESS
          </div>
          <div style={{ fontSize: "12px", color: "#fff", marginTop: "5px" }}>
            SAT_DEMO_1 &amp; SAT_DEMO_2 are destroying each other
          </div>
        </div>
      )}

      {collisions.length > 0 && (
        <div className="collision-alerts">
          <h4 style={{ color: "#ff0000", marginTop: "0" }}>
            🚨 COLLISION(S) DETECTED ({collisions.length})
          </h4>
          {collisions.map((c, idx) => (
            <div key={idx} className="collision-item critical">
              <div className="collision-names">
                <strong>{c.sat1}</strong>
                <span className="arrow">💥</span>
                <strong>{c.sat2}</strong>
              </div>
              <div className="collision-distance">
                Distance: {c.distance} km
              </div>
              <div className="collision-time">Collision at: {c.timestamp}</div>
            </div>
          ))}
          <button
            onClick={resetCollisions}
            style={{
              marginTop: "10px",
              padding: "10px 16px",
              background: "#ff6b6b",
              color: "#fff",
              border: "2px solid #ff0000",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "14px",
              width: "100%",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#ff0000";
              e.target.style.boxShadow = "0 0 20px rgba(255, 0, 0, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#ff6b6b";
              e.target.style.boxShadow = "none";
            }}
          >
            🔄 Reset & Restart Demo
          </button>
        </div>
      )}

      {destroyedSatellites.size > 0 && (
        <div className="closest-satellites">
          <h4>🗑️ Destroyed Satellites ({destroyedSatellites.size})</h4>
          {Array.from(destroyedSatellites).map((satName, idx) => (
            <div key={idx} className="closest-item">
              <span style={{ color: "#ff6b6b", fontWeight: "bold" }}>
                ✗ {satName}
              </span>
            </div>
          ))}
        </div>
      )}

      {collisions.length === 0 && destroyedSatellites.size === 0 && demoActive && (
        <p className="safe" style={{ background: "rgba(255, 165, 0, 0.1)", borderLeftColor: "#ffaa00" }}>
          ⏳ Monitoring demo collision...
        </p>
      )}

      {collisions.length === 0 && destroyedSatellites.size === 0 && !demoActive && (
        <p className="safe">✓ All satellites safe - no collisions detected</p>
      )}

      {/* Satellites from table.txt */}
      {satellitesList.length > 0 && (
        <div className="satellites-section" style={{ marginTop: "20px", padding: "15px", background: "rgba(100, 150, 255, 0.1)", borderRadius: "8px", borderLeft: "4px solid #6496ff" }}>
          <h4>📡 Loaded Satellites ({satellitesList.length})</h4>
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {satellitesList.slice(0, 15).map((sat, idx) => (
              <div key={idx} style={{ padding: "8px", borderBottom: "1px solid rgba(100, 150, 255, 0.3)", fontSize: "12px" }}>
                <div style={{ fontWeight: "bold" }}>{sat.name}</div>
                <div style={{ color: "#666", fontSize: "11px" }}>
                  NORAD: {sat.noradCatalogNumber} | Inclination: {sat.inclination.toFixed(2)}° | Mean Motion: {sat.meanMotion.toFixed(4)}
                </div>
              </div>
            ))}
            {satellitesList.length > 15 && (
              <div style={{ padding: "8px", color: "#999", textAlign: "center" }}>
                ... and {satellitesList.length - 15} more satellites
              </div>
            )}
          </div>
        </div>
      )}

      {/* Detected Collisions from table.txt */}
      {detectedCollisions.length > 0 && (
        <div className="collisions-section" style={{ marginTop: "15px", padding: "15px", background: "rgba(255, 100, 100, 0.1)", borderRadius: "8px", borderLeft: "4px solid #ff6464" }}>
          <h4>⚠️ Potential Collisions Detected ({detectedCollisions.length})</h4>
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {detectedCollisions.map((collision, idx) => (
              <div key={idx} className={`collision-item ${collision.severity}`} style={{ padding: "10px", marginBottom: "8px", background: collision.severity === 'critical' ? "rgba(255, 0, 0, 0.1)" : "rgba(255, 165, 0, 0.1)", borderRadius: "4px", borderLeft: collision.severity === 'critical' ? "3px solid #ff0000" : "3px solid #ffaa00" }}>
                <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
                  {collision.satellite1.substring(0, 25)} ↔ {collision.satellite2.substring(0, 25)}
                </div>
                <div style={{ fontSize: "12px", color: collision.severity === 'critical' ? "#cc0000" : "#cc6600" }}>
                  <strong>Severity:</strong> {collision.severity === 'critical' ? '🔴 CRITICAL' : '🟠 WARNING'} | <strong>Risk Score:</strong> {collision.distance}
                </div>
                <div style={{ fontSize: "11px", color: "#666", marginTop: "3px" }}>
                  NORAD: {collision.noradNum1} ↔ {collision.noradNum2}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {detectedCollisions.length === 0 && satellitesList.length > 0 && (
        <div style={{ marginTop: "15px", padding: "15px", background: "rgba(100, 200, 100, 0.1)", borderRadius: "8px", borderLeft: "4px solid #64c840" }}>
          <p style={{ margin: 0 }}>✓ No collisions detected in {satellitesList.length} satellites from table.txt</p>
        </div>
      )}
    </div>
  );
}
