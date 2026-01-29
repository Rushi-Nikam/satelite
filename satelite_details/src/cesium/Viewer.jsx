import * as Cesium from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

export default function Viewer({ onViewerReady }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const viewer = new Cesium.Viewer(containerRef.current, {
      terrainProvider: new Cesium.CesiumTerrainProvider({
        url: Cesium.IonResource.fromAssetId(1)
      }),
      shouldAnimate: true
    });

    onViewerReady(viewer);

    return () => viewer.destroy();
  }, []);

  return <div ref={containerRef} style={{ width: "100%", height: "100vh" }} />;
}
