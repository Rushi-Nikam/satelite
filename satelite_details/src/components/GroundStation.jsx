import { Cartesian3 } from "cesium";

export default function GroundStation({ viewer }) {
  if (!viewer) return null;

  viewer.entities.add({
    name: "Pune Ground Station",
    position: Cartesian3.fromDegrees(73.8567, 18.5204),
    point: { pixelSize: 10, color: Cesium.Color.RED },
  });

  return null;
}
