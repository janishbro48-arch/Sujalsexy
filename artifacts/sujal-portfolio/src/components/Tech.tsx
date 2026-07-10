import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Preload } from "@react-three/drei";
import SectionWrapper from "../hoc/SectionWrapper";
import { technologies } from "../constants";
import CanvasErrorBoundary from "./CanvasErrorBoundary";
import { isWebGLAvailable } from "../utils/webgl";

const CanvasLoader = () => (
  <div className="flex justify-center items-center w-full h-full">
    <div className="canvas-loader" style={{ fontSize: "6px" }} />
  </div>
);

const Ball = ({ color }: { color: string }) => (
  <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
    <ambientLight intensity={0.5} />
    <directionalLight position={[0, 0, 0.05]} />
    <mesh castShadow receiveShadow scale={2.75}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color={color}
        polygonOffset
        polygonOffsetFactor={-5}
        flatShading
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  </Float>
);

const BallFallback = ({ color }: { color: string }) => (
  <div
    className="w-full h-full rounded-full border-2"
    style={{ background: color, borderColor: color, opacity: 0.8 }}
  />
);

const BallCanvas = ({ color }: { color: string }) => {
  const [webglOk] = useState(() => isWebGLAvailable());

  if (!webglOk) return <BallFallback color={color} />;

  return (
    <CanvasErrorBoundary fallback={<BallFallback color={color} />}>
      <Canvas frameloop="always" dpr={[1, 2]} gl={{ preserveDrawingBuffer: true }}>
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls enableZoom={false} />
          <Ball color={color} />
        </Suspense>
        <Preload all />
      </Canvas>
    </CanvasErrorBoundary>
  );
};

const Tech = () => (
  <div>
    <div className="text-center mb-10">
      <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
        What technologies I use
      </p>
      <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
        Skills & Tools.
      </h2>
    </div>

    <div className="flex flex-row flex-wrap justify-center gap-10">
      {technologies.map((tech) => (
        <div className="w-28 h-28 flex flex-col items-center gap-2" key={tech.name}>
          <div className="w-24 h-24 cursor-pointer">
            <BallCanvas color={tech.color} />
          </div>
          <p className="text-secondary text-sm font-medium text-center">{tech.name}</p>
        </div>
      ))}
    </div>
  </div>
);

export default SectionWrapper(Tech, "skills");
