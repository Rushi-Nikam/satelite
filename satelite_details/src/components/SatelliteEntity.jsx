import { useEffect } from "react";
import * as Cesium from "cesium";
import { getPosition } from "../services/satelliteService";

// Map satellite types to colors, sizes, and custom icons
const SATELLITE_CONFIG = {
  ISS: {
    color: Cesium.Color.RED,
    scale: 1.5,
    pixelSize: 20,
    label: "🛰️ ISS",
    icon: "🛰️",
    description: "International Space Station",
  },
  HUBBLE: {
    color: Cesium.Color.BLUE,
    scale: 1.2,
    pixelSize: 18,
    label: "🔭 Hubble",
    icon: "🔭",
    description: "Hubble Space Telescope",
  },
  NOAA18: {
    color: Cesium.Color.GREEN,
    scale: 1.0,
    pixelSize: 16,
    label: "📡 NOAA-18",
    icon: "📡",
    description: "NOAA Weather Satellite",
  },
  DEFAULT: {
    color: Cesium.Color.YELLOW,
    scale: 1.0,
    pixelSize: 16,
    label: "🛰️ Satellite",
    icon: "🛰️",
    description: "Satellite",
  },
};

// Create a realistic 3D satellite icon
function createRealisticSatelliteIcon(satelliteType) {
  const canvas = document.createElement("canvas");
  canvas.width = 48;
  canvas.height = 48;
  const ctx = canvas.getContext("2d");
  
  // Make transparent background
  ctx.clearRect(0, 0, 48, 48);

  if (satelliteType === "ISS") {
    // Draw ISS - resembles a cross/truss structure
    ctx.strokeStyle = "#FFD700";
    ctx.lineWidth = 2;
    ctx.shadowColor = "rgba(255, 215, 0, 0.8)";
    ctx.shadowBlur = 10;
    
    // Main truss
    ctx.beginPath();
    ctx.moveTo(10, 24);
    ctx.lineTo(38, 24);
    ctx.stroke();
    
    // Solar panels
    ctx.beginPath();
    ctx.moveTo(24, 10);
    ctx.lineTo(24, 38);
    ctx.stroke();
    
    // Solar panel rectangles
    ctx.fillStyle = "rgba(255, 215, 0, 0.6)";
    ctx.fillRect(8, 20, 8, 8);
    ctx.fillRect(32, 20, 8, 8);
    ctx.fillRect(20, 8, 8, 8);
    ctx.fillRect(20, 32, 8, 8);
    
    // Center module
    ctx.fillStyle = "#FFD700";
    ctx.fillRect(20, 20, 8, 8);
  } else if (satelliteType === "HUBBLE") {
    // Draw Hubble - cylindrical telescope
    ctx.fillStyle = "#87CEEB";
    ctx.shadowColor = "rgba(135, 206, 235, 0.8)";
    ctx.shadowBlur = 10;
    
    // Main cylinder body
    ctx.fillRect(16, 10, 16, 28);
    ctx.strokeStyle = "#4682B4";
    ctx.lineWidth = 1;
    ctx.strokeRect(16, 10, 16, 28);
    
    // Mirror detail
    ctx.fillStyle = "#E0E0E0";
    ctx.fillRect(18, 12, 12, 6);
    ctx.strokeStyle = "#4682B4";
    ctx.strokeRect(18, 12, 12, 6);
    
    // Solar panels
    ctx.fillStyle = "rgba(135, 206, 235, 0.7)";
    ctx.fillRect(8, 22, 6, 4);
    ctx.fillRect(34, 22, 6, 4);
  } else if (satelliteType === "NOAA18") {
    // Draw NOAA weather satellite - box with antennas
    ctx.fillStyle = "#32CD32";
    ctx.shadowColor = "rgba(50, 205, 50, 0.8)";
    ctx.shadowBlur = 10;
    
    // Main body
    ctx.fillRect(14, 14, 20, 20);
    ctx.strokeStyle = "#228B22";
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, 20, 20);
    
    // Sensor array
    ctx.fillStyle = "#FFD700";
    ctx.fillRect(16, 16, 5, 5);
    ctx.fillRect(27, 16, 5, 5);
    ctx.fillRect(16, 27, 5, 5);
    ctx.fillRect(27, 27, 5, 5);
    
    // Antennas
    ctx.strokeStyle = "#32CD32";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(12, 24);
    ctx.lineTo(6, 24);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(36, 24);
    ctx.lineTo(42, 24);
    ctx.stroke();
  } else {
    // Generic satellite
    ctx.fillStyle = "#CCCCCC";
    ctx.shadowColor = "rgba(200, 200, 200, 0.8)";
    ctx.shadowBlur = 10;
    
    ctx.beginPath();
    ctx.arc(24, 24, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#888888";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  return canvas.toDataURL();
}

function SatelliteEntity({ viewer, satellite, focused }) {
  useEffect(() => {
    if (!viewer || !satellite) return;

    const config = SATELLITE_CONFIG[satellite.id] || SATELLITE_CONFIG.DEFAULT;
    const iconUrl = createRealisticSatelliteIcon(satellite.id);

    let entity = null;
    let preRenderListener = null;

    try {
      entity = viewer.entities.add({
        id: `sat-${satellite.id}`,
        billboard: {
          image: iconUrl,
          scale: focused ? 1.0 : 0.6,
          pixelOffset: new Cesium.Cartesian2(0, -15),
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          heightReference: Cesium.HeightReference.NONE,
        },
        properties: {
          name: satellite.name,
          id: satellite.id,
          description: satellite.description,
          type: "satellite",
        },
      });

      // Track focused satellite
      if (focused) {
        viewer.trackedEntity = entity;
      }

      // Update position on each frame
      preRenderListener = viewer.scene.preRender.addEventListener(() => {
        if (!entity || !satellite || !satellite.line1 || !satellite.line2) return;

        try {
          const pos = getPosition(satellite, new Date());
          entity.position = Cesium.Cartesian3.fromDegrees(
            pos.lon,
            pos.lat,
            pos.height
          );

          // Update scale based on focus
          if (entity.billboard) {
            entity.billboard.scale = focused ? 1.0 : 0.6;
          }
        } catch (error) {
          console.error(`Error updating ${satellite.id} position:`, error);
        }
      });
    } catch (error) {
      console.error("Error initializing satellite entity:", error);
    }

    // Cleanup function
    return () => {
      if (preRenderListener) {
        viewer.scene.preRender.removeEventListener(preRenderListener);
      }
      if (entity) {
        viewer.entities.removeById(entity.id);
      }
    };
  }, [viewer, satellite, focused]);

  return null;
}

export default SatelliteEntity;
