import { useEffect, useRef, useState } from "react";
import * as Cesium from "cesium";

export default function CesiumViewer({ children }) {
  const ref = useRef(null);
  const [viewer, setViewer] = useState(null);

  useEffect(() => {
    const v = new Cesium.Viewer(ref.current, {
      timeline: true,
      animation: true,
      shouldAnimate: true,
      sceneMode: Cesium.SceneMode.SCENE3D,
      infoBox: false,
    });

    // Enable camera controls
    v.scene.screenSpaceCameraController.enableRotate = true;
    v.scene.screenSpaceCameraController.enableZoom = true;
    v.scene.screenSpaceCameraController.enablePan = true;
    v.scene.screenSpaceCameraController.enableTilt = true;

    v.scene.globe.enableLighting = true;
    setViewer(v);

    return () => v.destroy();
  }, []);

  return (
    <>
      <div ref={ref} style={{ width: "100%", height: "100vh" }} />
      {viewer && children(viewer)}
    </>
  );
}
