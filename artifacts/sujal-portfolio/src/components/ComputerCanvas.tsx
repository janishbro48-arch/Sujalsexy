import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import CanvasErrorBoundary from "./CanvasErrorBoundary";
import { isWebGLAvailable } from "../utils/webgl";

const CanvasLoader = () => (
  <div className="flex justify-center items-center w-full h-full text-white flex-col gap-2">
    <div className="canvas-loader"></div>
    <p className="text-sm font-semibold mt-10">Loading 3D...</p>
  </div>
);

const Computers = ({ isMobile }: { isMobile: boolean }) => (
  <group>
    <ambientLight intensity={0.5} />
    <hemisphereLight groundColor="black" intensity={1} />
    <spotLight
      position={[-20, 50, 10]}
      angle={0.12}
      penumbra={1}
      intensity={2}
      castShadow
      shadow-mapSize={1024}
    />
    <pointLight intensity={2} position={[0, 1, 0]} color="#915EFF" />

    <mesh
      position={isMobile ? [0, -2, -1] : [0, -2, -1.5]}
      scale={isMobile ? 0.7 : 1}
      rotation={[-0.01, -0.2, -0.1]}
    >
      {/* Desk Base */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[6, 0.2, 4]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Monitor Stand */}
      <mesh position={[0, 0.5, -1]}>
        <boxGeometry args={[0.5, 1, 0.5]} />
        <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Monitor Frame */}
      <mesh position={[0, 1.5, -0.8]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[4.2, 2.4, 0.2]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      {/* Screen Glow */}
      <mesh position={[0, 1.5, -0.69]} rotation={[-0.1, 0, 0]}>
        <planeGeometry args={[4, 2.2]} />
        <meshBasicMaterial color="#00DBDE" />
      </mesh>
      {/* Keyboard */}
      <mesh position={[0, 0.1, 1]} rotation={[0.05, 0, 0]}>
        <boxGeometry args={[2.5, 0.1, 1.5]} />
        <meshStandardMaterial color="#222222" metalness={0.8} roughness={0.4} />
      </mesh>
      {/* Floor Glow */}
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
      <div className="w-full h-full flex items-center justify-center">
        <div className="relative w-64 h-48 mx-auto">
          <div className="absolute inset-0 rounded-xl border-2 border-[#915EFF]/40 bg-[#151030] flex items-center justify-center">
            <div className="w-40 h-28 rounded bg-[#00DBDE]/20 border border-[#00DBDE]/50 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-[#915EFF] animate-pulse" />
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
        gl={{ preserveDrawingBuffer: true }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <Computers isMobile={isMobile} />
        </Suspense>
        <Preload all />
      </Canvas>
    </CanvasErrorBoundary>
  );
};

export default ComputerCanvas;
