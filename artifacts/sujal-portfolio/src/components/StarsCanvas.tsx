import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense } from "react";
import { PointMaterial, Points, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import CanvasErrorBoundary from "./CanvasErrorBoundary";
import { isWebGLAvailable } from "../utils/webgl";

const Stars = (props: object) => {
  const ref = useRef<any>(null);
  const sphere = random.inSphere(new Float32Array(5000), { radius: 1.2 });

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#f272c8"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const [webglOk] = useState(() => isWebGLAvailable());

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        background: "#050816", // always dark — visible before & after WebGL
      }}
    >
      {webglOk && (
        <CanvasErrorBoundary fallback={null}>
          {/* alpha: true makes the canvas transparent so #050816 body shows through */}
          <Canvas
            camera={{ position: [0, 0, 1] }}
            gl={{ alpha: true, antialias: false }}
            style={{ background: "transparent" }}
          >
            <Suspense fallback={null}>
              <Stars />
            </Suspense>
            <Preload all />
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
};

export default StarsCanvas;
