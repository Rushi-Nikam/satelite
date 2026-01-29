import * as Cesium from "cesium";
import * as satelliteLib from "satellite.js";
import { useEffect } from "react";

function OrbitPath({ viewer, satellite, visible = false, dashed = false }) {
  useEffect(() => {
    if (!viewer || !satellite || !satellite.line1 || !satellite.line2 || !visible) return;

    try {
      const satrec = satelliteLib.twoline2satrec(
        satellite.line1,
        satellite.line2
      );
      const positions = [];
      const start = new Date();

      for (let i = 0; i < 90; i++) {
        const time = new Date(start.getTime() + i * 60 * 1000);
        const pv = satelliteLib.propagate(satrec, time);

        if (pv.error) {
          console.warn("Propagation error:", pv.error);
          continue;
        }

        const gmst = satelliteLib.gstime(time);
        const gd = satelliteLib.eciToGeodetic(pv.position, gmst);

        positions.push(
          Cesium.Cartesian3.fromDegrees(
            satelliteLib.degreesLong(gd.longitude),
            satelliteLib.degreesLat(gd.latitude),
            gd.height * 1000
          )
        );
      }

      if (positions.length > 0) {
        // Use dotted gray material
        const material = dashed 
          ? new Cesium.PolylineDashMaterialProperty({
              color: Cesium.Color.GRAY.withAlpha(0.7),
              dashLength: 16.0,
            })
          : Cesium.Color.GRAY.withAlpha(0.6);

        const polylineEntity = viewer.entities.add({
          id: `${satellite.id}_orbit`,
          polyline: {
            positions,
            width: 2,
            material,
            clampToGround: false,
          },
          properties: {
            name: `${satellite.name} Orbit Path`,
          },
        });

        return () => {
          viewer.entities.removeById(polylineEntity.id);
        };
      }
    } catch (error) {
      console.error("Error calculating orbit path:", error);
    }
  }, [viewer, satellite, visible, dashed]);

  return null;
}

export default OrbitPath;
