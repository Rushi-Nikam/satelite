import { useEffect, useState } from "react";
import * as Cesium from "cesium";
import "./CollisionDetector.css";

/**
 * CollisionSimulator - Visualizes satellite collisions and debris field
 * Shows 5 satellites with collision detection and visualization
 */
export default function CollisionSimulator({ viewer }) {
  const [simulationState, setSimulationState] = useState("idle"); // idle, approaching, collision, debris
  const [collisionInfo, setCollisionInfo] = useState(null);
  const [debrisCount, setDebrisCount] = useState(0);
  const [timeline, setTimeline] = useState([]);

  // 5 Satellites from table.txt
  const SATELLITES = [
    {
      id: "CALSPHERE_1",
      name: "CALSPHERE 1",
      norad: "00900",
      inclination: 90.2175,
      raan: 68.3916,
      meanMotion: 13.76,
      mass: 100, // kg
      color: Cesium.Color.BLUE,
      position: { x: 6724000, y: 0, z: 0 }, // LEO altitude ~350km
    },
    {
      id: "CALSPHERE_2",
      name: "CALSPHERE 2",
      norad: "00902",
      inclination: 90.2313,
      raan: 72.3581,
      meanMotion: 13.53,
      mass: 100,
      color: Cesium.Color.CYAN,
      position: { x: 6724150, y: 50000, z: 0 }, // 150km away
    },
    {
      id: "TEMPSAT_1",
      name: "TEMPSAT 1",
      norad: "01512",
      inclination: 89.9865,
      raan: 212.625,
      meanMotion: 13.34,
      mass: 120,
      color: Cesium.Color.GREEN,
      position: { x: 6724200, y: -40000, z: 30000 },
    },
    {
      id: "CALSPHERE_4A",
      name: "CALSPHERE 4A",
      norad: "01520",
      inclination: 89.9106,
      raan: 123.8898,
      meanMotion: 13.36,
      mass: 115,
      color: Cesium.Color.YELLOW,
      position: { x: 6724300, y: 60000, z: -20000 },
    },
    {
      id: "RIGIDSPHERE_2",
      name: "RIGIDSPHERE 2 (LCS 4)",
      norad: "05398",
      inclination: 87.6209,
      raan: 19.2948,
      meanMotion: 14.38,
      mass: 95,
      color: Cesium.Color.RED,
      position: { x: 6724100, y: -30000, z: 40000 },
    },
  ];

  // Collision pair: CALSPHERE 1 vs CALSPHERE 2
  const SAT1 = SATELLITES[0];
  const SAT2 = SATELLITES[1];
  const RELATIVE_VELOCITY = 23; // m/s
  const COLLISION_THRESHOLD = 1000; // 1km in meters

  // Store satellite positions
  const satPositions = {
    CALSPHERE_1: new Cesium.Cartesian3(6724000, 0, 0),
    CALSPHERE_2: new Cesium.Cartesian3(6724150, 50000, 0),
    TEMPSAT_1: new Cesium.Cartesian3(6724200, -40000, 30000),
    CALSPHERE_4A: new Cesium.Cartesian3(6724300, 60000, -20000),
    RIGIDSPHERE_2: new Cesium.Cartesian3(6724100, -30000, 40000),
  };

  // Add satellites to the viewer
  useEffect(() => {
    if (!viewer) return;

    SATELLITES.forEach((sat) => {
      // Add satellite point with CallbackProperty for dynamic positioning
      viewer.entities.add({
        id: `sat-${sat.id}`,
        position: new Cesium.CallbackProperty(() => {
          return satPositions[sat.id];
        }, false),
        point: {
          pixelSize: 10,
          color: sat.color,
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 2,
        },
        label: {
          text: sat.name,
          font: "14px sans-serif",
          fillColor: sat.color,
          pixelOffset: new Cesium.Cartesian2(0, -20),
        },
        properties: {
          type: "satellite",
          satelliteId: sat.id,
        },
      });

      // Add orbital info label with CallbackProperty
      viewer.entities.add({
        position: new Cesium.CallbackProperty(() => {
          return satPositions[sat.id];
        }, false),
        label: {
          text: `${sat.norad} | ${sat.meanMotion.toFixed(2)} rev/day`,
          font: "10px sans-serif",
          fillColor: Cesium.Color.WHITE,
          pixelOffset: new Cesium.Cartesian2(0, -40),
          scale: 0.8,
        },
      });
    });

    return () => {
      // Clean up entities
      viewer.entities.removeAll();
    };
  }, [viewer]);

  // Start simulation
  const startCollisionSimulation = () => {
    setSimulationState("approaching");
    setTimeline([
      { time: "t = -60 sec", event: "Collision Alert", status: "⚠️" },
      { time: "t = -10 sec", event: "Distance: 250m", status: "🔴" },
    ]);

    let progress = 0;
    const approachInterval = setInterval(() => {
      progress += 1;

      if (progress < 60) {
        // Approaching phase
        const newPos1X = SAT1.position.x + progress * 100;
        const newPos1Y = SAT1.position.y + progress * 50;
        const newPos2X = SAT2.position.x - progress * 100;
        const newPos2Y = SAT2.position.y - progress * 50;

        satPositions.CALSPHERE_1 = new Cesium.Cartesian3(newPos1X, newPos1Y, SAT1.position.z);
        satPositions.CALSPHERE_2 = new Cesium.Cartesian3(newPos2X, newPos2Y, SAT2.position.z);
      } else {
        clearInterval(approachInterval);
        triggerCollision();
      }
    }, 100);
  };

  const triggerCollision = () => {
    setSimulationState("collision");

    // Collision point (midpoint)
    const collisionPos = new Cesium.Cartesian3(
      (SAT1.position.x + SAT2.position.x) / 2,
      (SAT1.position.y + SAT2.position.y) / 2,
      (SAT1.position.z + SAT2.position.z) / 2
    );

    // Collision info
    const collision = {
      satellite1: SAT1.name,
      satellite2: SAT2.name,
      energy: 2645, // MJ
      equivalentTNT: 632, // kg
      fragments: 95000,
      timestamp: new Date().toISOString(),
    };

    setCollisionInfo(collision);
    setTimeline((prev) => [
      ...prev,
      { time: "t = 0.0 ms", event: "💥 COLLISION IMPACT", status: "⚡" },
      {
        time: "t = 0.1 ms",
        event: "Fragmentation begins",
        status: "💢",
      },
    ]);

    // Create explosion effect
    createExplosionEffect(collisionPos);

    // Hide colliding satellites
    const entity1 = viewer.entities.getById(`sat-${SAT1.id}`);
    const entity2 = viewer.entities.getById(`sat-${SAT2.id}`);
    if (entity1) entity1.show = false;
    if (entity2) entity2.show = false;

    // Start debris creation
    setTimeout(() => {
      createDebrisField(collisionPos);
    }, 500);
  };

  const createExplosionEffect = (position) => {
    // Explosion sphere
    const explosion = viewer.entities.add({
      position: position,
      ellipsoid: {
        radii: new Cesium.Cartesian3(500000, 500000, 500000),
        material: Cesium.Color.RED.withAlpha(0.5),
        outline: true,
        outlineColor: Cesium.Color.ORANGERED,
        outlineWidth: 3,
      },
    });

    // Pulse animation
    let radius = 500000;
    let expanding = true;
    let pulseCount = 0;

    const pulseInterval = setInterval(() => {
      if (expanding) {
        radius += 100000;
        if (radius >= 1000000) expanding = false;
      } else {
        radius -= 150000;
        if (radius <= 0) {
          clearInterval(pulseInterval);
          viewer.entities.remove(explosion);
          return;
        }
      }

      explosion.ellipsoid.radii = new Cesium.Cartesian3(radius, radius, radius);
      explosion.ellipsoid.material = Cesium.Color.RED.withAlpha(
        0.5 * (1 - radius / 2000000)
      );
    }, 50);

    // Central impact marker
    viewer.entities.add({
      position: position,
      point: {
        pixelSize: 100,
        color: Cesium.Color.RED,
        outlineColor: Cesium.Color.YELLOW,
        outlineWidth: 8,
      },
      label: {
        text: "💥 COLLISION",
        font: "bold 20px Arial",
        fillColor: Cesium.Color.RED,
        pixelOffset: new Cesium.Cartesian2(0, -80),
      },
    });

    // Play collision sound
    playCollisionSound();
  };

  const createDebrisField = (centerPosition) => {
    setSimulationState("debris");
    const debrisCount = 100; // Visible debris particles
    const debrisRadius = 1000000; // 1000 km debris field
    let createdDebris = 0;

    // Debris velocity spectrum
    const velocitySpectrum = [
      { min: 7400, max: 7500, color: Cesium.Color.RED, percent: 30 },
      { min: 7600, max: 7700, color: Cesium.Color.ORANGE, percent: 40 },
      { min: 7800, max: 7900, color: Cesium.Color.YELLOW, percent: 20 },
      { min: 8000, max: 8100, color: Cesium.Color.WHITE, percent: 10 },
    ];

    setTimeline((prev) => [
      ...prev,
      { time: "t = +1 sec", event: "Debris cloud expands (100m radius)", status: "💥" },
    ]);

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

      // Pick velocity spectrum
      const velSpec = velocitySpectrum[Math.floor(Math.random() * velocitySpectrum.length)];
      const velocity = velSpec.min + Math.random() * (velSpec.max - velSpec.min);

      // Create debris
      const debris = viewer.entities.add({
        position: debrisPosition,
        point: {
          pixelSize: Math.random() * 6 + 2,
          color: velSpec.color,
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 1,
        },
      });

      // Add debris trail
      viewer.entities.add({
        polyline: {
          positions: new Cesium.CallbackProperty(() => {
            const currentPos = debris.position.getValue(Cesium.JulianDate.now());
            return [centerPosition, currentPos];
          }, false),
          width: 1,
          material: velSpec.color.withAlpha(0.4),
        },
      });

      // Fade out debris
      let opacity = 0.9;
      const fadeInterval = setInterval(() => {
        opacity -= 0.1;
        if (opacity <= 0) {
          viewer.entities.remove(debris);
          clearInterval(fadeInterval);
        }
      }, 300);

      createdDebris++;
    }

    setDebrisCount(createdDebris);

    setTimeline((prev) => [
      ...prev,
      {
        time: "t = +10 sec",
        event: `${createdDebris} visible debris particles created`,
        status: "✨",
      },
    ]);
  };

  const playCollisionSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      for (let j = 0; j < 5; j++) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 1000 + j * 400;
        oscillator.type = "sine";
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        oscillator.start(audioContext.currentTime + j * 0.15);
        oscillator.stop(audioContext.currentTime + 1);
      }
    } catch (error) {
      console.log("Audio not available");
    }
  };

  const resetSimulation = () => {
    setSimulationState("idle");
    setCollisionInfo(null);
    setDebrisCount(0);
    setTimeline([]);

    // Reset satellite positions to original locations
    satPositions.CALSPHERE_1 = new Cesium.Cartesian3(6724000, 0, 0);
    satPositions.CALSPHERE_2 = new Cesium.Cartesian3(6724150, 50000, 0);
    satPositions.TEMPSAT_1 = new Cesium.Cartesian3(6724200, -40000, 30000);
    satPositions.CALSPHERE_4A = new Cesium.Cartesian3(6724300, 60000, -20000);
    satPositions.RIGIDSPHERE_2 = new Cesium.Cartesian3(6724100, -30000, 40000);

    // Remove explosion and debris
    const entitiesToRemove = [];
    viewer.entities.values.forEach((entity) => {
      if (
        entity.label &&
        (entity.label.text.getValue() === "💥 COLLISION" ||
          entity.polyline)
      ) {
        entitiesToRemove.push(entity);
      }
    });
    entitiesToRemove.forEach((e) => viewer.entities.remove(e));
  };

  return (
    <div
      className="collision-simulator"
      style={{
        padding: "20px",
        background: "rgba(0, 0, 0, 0.8)",
        borderRadius: "8px",
        color: "#fff",
        fontFamily: "monospace",
        maxHeight: "600px",
        overflowY: "auto",
      }}
    >
      <h2>🛰️ Satellite Collision Simulator</h2>

      {/* Status Display */}
      <div
        style={{
          padding: "15px",
          background:
            simulationState === "idle"
              ? "rgba(100, 200, 100, 0.2)"
              : simulationState === "collision"
              ? "rgba(255, 0, 0, 0.3)"
              : "rgba(255, 150, 0, 0.2)",
          borderLeft: `4px solid ${
            simulationState === "idle"
              ? "#64c840"
              : simulationState === "collision"
              ? "#ff0000"
              : "#ffaa00"
          }`,
          borderRadius: "4px",
          marginBottom: "15px",
        }}
      >
        <div style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "5px" }}>
          Status:{" "}
          {simulationState === "idle"
            ? "🟢 Ready"
            : simulationState === "approaching"
            ? "🟡 Approaching..."
            : simulationState === "collision"
            ? "🔴 COLLISION!"
            : "🟠 Debris Spreading"}
        </div>
        {collisionInfo && (
          <div style={{ fontSize: "12px", color: "#ffaa00" }}>
            <div>
              ⚡ {collisionInfo.satellite1} ↔ {collisionInfo.satellite2}
            </div>
            <div>
              💥 Energy: {collisionInfo.energy} MJ ({collisionInfo.equivalentTNT} kg TNT)
            </div>
            <div>🧨 Fragments created: {collisionInfo.fragments.toLocaleString()}</div>
            <div>✨ Visible debris: {debrisCount}</div>
          </div>
        )}
      </div>

      {/* Satellite Information */}
      <div
        style={{
          padding: "15px",
          background: "rgba(50, 100, 200, 0.2)",
          borderRadius: "4px",
          marginBottom: "15px",
          fontSize: "12px",
        }}
      >
        <h4 style={{ marginTop: 0 }}>📡 5 Satellites in Near-Earth Orbit</h4>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {SATELLITES.map((sat) => (
            <div
              key={sat.id}
              style={{
                padding: "8px",
                background: "rgba(0, 0, 0, 0.3)",
                borderRadius: "4px",
                borderLeft: `3px solid ${sat.color.toCssColorString()}`,
              }}
            >
              <strong>{sat.name}</strong>
              <div style={{ color: "#aaa", fontSize: "11px" }}>
                NORAD: {sat.norad} | Mass: {sat.mass}kg
              </div>
              <div style={{ color: "#aaa", fontSize: "11px" }}>
                Inclination: {sat.inclination.toFixed(2)}° | Mean Motion: {sat.meanMotion.toFixed(2)}/day
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Collision Details */}
      {collisionInfo && (
        <div
          style={{
            padding: "15px",
            background: "rgba(255, 0, 0, 0.2)",
            borderRadius: "4px",
            marginBottom: "15px",
            fontSize: "12px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#ff6b6b" }}>💥 Collision Details</h4>
          <div>
            <strong>Impact Point:</strong> ~150 km altitude (North Sea region)
          </div>
          <div>
            <strong>Relative Velocity:</strong> {RELATIVE_VELOCITY} m/s (83 km/h)
          </div>
          <div>
            <strong>Kinetic Energy:</strong> {collisionInfo.energy} MJ
          </div>
          <div>
            <strong>TNT Equivalent:</strong> {collisionInfo.equivalentTNT} kg (20 tons conventional bomb)
          </div>
          <div>
            <strong>Total Fragments:</strong> ~{collisionInfo.fragments.toLocaleString()} pieces
          </div>
          <div style={{ marginTop: "10px", color: "#ffaa00" }}>
            Large fragments (&gt;10cm): ~200 pieces (2-10 years decay)
            <br />
            Medium fragments (1-10cm): ~5,000 pieces (6-24 months decay)
            <br />
            Small fragments (&lt;1cm): ~90,000+ pieces (weeks-months decay)
          </div>
        </div>
      )}

      {/* Timeline */}
      {timeline.length > 0 && (
        <div
          style={{
            padding: "15px",
            background: "rgba(150, 150, 0, 0.2)",
            borderRadius: "4px",
            marginBottom: "15px",
            fontSize: "11px",
          }}
        >
          <h4 style={{ marginTop: 0 }}>⏱️ Event Timeline</h4>
          {timeline.map((event, idx) => (
            <div key={idx} style={{ marginBottom: "5px" }}>
              <span style={{ color: "#ffaa00", fontWeight: "bold" }}>{event.time}</span>
              {" "} {event.status} {event.event}
            </div>
          ))}
        </div>
      )}

      {/* Controls */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={startCollisionSimulation}
          disabled={simulationState !== "idle"}
          style={{
            flex: 1,
            padding: "10px",
            background: simulationState === "idle" ? "#4CAF50" : "#555",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: simulationState === "idle" ? "pointer" : "not-allowed",
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          ▶️ Start Collision Simulation
        </button>
        <button
          onClick={resetSimulation}
          style={{
            flex: 1,
            padding: "10px",
            background: "#ff6b6b",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          🔄 Reset
        </button>
      </div>

      <div
        style={{
          marginTop: "15px",
          padding: "10px",
          background: "rgba(100, 100, 100, 0.3)",
          borderRadius: "4px",
          fontSize: "11px",
          color: "#aaa",
        }}
      >
        💡 Click "Start Collision Simulation" to watch CALSPHERE 1 and CALSPHERE 2 collide,
        creating a debris field of ~95,000 fragments that will gradually re-enter Earth's
        atmosphere.
      </div>
    </div>
  );
}
