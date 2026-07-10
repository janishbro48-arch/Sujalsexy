import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import CanvasErrorBoundary from "./CanvasErrorBoundary";
import { isWebGLAvailable } from "../utils/webgl";

const CanvasLoader = () => (
  <div className="flex justify-center items-center w-full h-full flex-col gap-2">
    <div className="canvas-loader" />
    <p className="text-sm font-semibold mt-10" style={{ color: "#aaa6c3" }}>Loading 3D...</p>
  </div>
);

const Computers = ({ isMobile }: { isMobile: boolean }) => (
  <group>
    <ambientLight intensity={0.5} />
    <hemisphereLight groundColor="black" intensity={1} />
    <spotLight position={[-20, 50, 10]} angle={0.12} penumbra={1} intensity={2} castShadow shadow-mapSize={1024} />
    <pointLight intensity={2} position={[0, 1, 0]} color="#915EFF" />
    <mesh
      position={isMobile ? [0, -2, -1] : [0, -2, -1.5]}
      scale={isMobile ? 0.7 : 1}
      rotation={[-0.01, -0.2, -0.1]}
    >
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[6, 0.2, 4]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.5, -1]}>
        <boxGeometry args={[0.5, 1, 0.5]} />
        <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.5, -0.8]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[4.2, 2.4, 0.2]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0, 1.5, -0.69]} rotation={[-0.1, 0, 0]}>
        <planeGeometry args={[4, 2.2]} />
        <meshBasicMaterial color="#00DBDE" />
      </mesh>
      <mesh position={[0, 0.1, 1]} rotation={[0.05, 0, 0]}>
        <boxGeometry args={[2.5, 0.1, 1.5]} />
        <meshStandardMaterial color="#222222" metalness={0.8} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshBasicMaterial color="#915EFF" transparent opacity={0.1} />
      </mesh>
    </mesh>
  </group>
);

const ComputerCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [webglOk] = useState(() => isWebGLAvailable());

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 500px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (!webglOk) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ background: "transparent" }}>
        <div className="relative w-64 h-48 mx-auto">
          <div className="absolute inset-0 rounded-xl flex items-center justify-center"
            style={{ background: "#151030", border: "2px solid rgba(145,94,255,0.4)" }}>
            <div className="w-40 h-28 rounded flex items-center justify-center"
              style={{ background: "rgba(0,219,222,0.15)", border: "1px solid rgba(0,219,222,0.4)" }}>
              <div className="w-3 h-3 rounded-full animate-pulse" style={{ background: "#915EFF" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <CanvasErrorBoundary>
      <Canvas
        frameloop="demand"
        shadows
        dpr={[1, 2]}
        camera={{ position: [20, 3, 5], fov: 25 }}
        gl={{ preserveDrawingBuffer: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
          <Computers isMobile={isMobile} />
        </Suspense>
        <Preload all />
      </Canvas>
    </CanvasErrorBoundary>
  );
};

export default ComputerCanvas;
