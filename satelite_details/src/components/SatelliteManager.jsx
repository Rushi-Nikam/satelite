import SatelliteEntity from "./SatelliteEntity";
import OrbitPath from "./Orbitpath";
import CollisionVisualization from "./CollisionVisualization";

function SatelliteManager({ viewer, satellites }) {
  return (
    <>
      {satellites.map((sat) => (
        <>
          <SatelliteEntity key={sat.id} viewer={viewer} tle={sat} />
          <OrbitPath key={sat.id + "_orbit"} viewer={viewer} tle={sat} />
        </>
      ))}
      <CollisionVisualization viewer={viewer} satellites={satellites} />
    </>
  );
}

export default SatelliteManager;
