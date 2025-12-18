import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Stars = React.memo(function Stars() {
  const ref = useRef(null);
  const acc = useRef(0);

  const positions = useMemo(() => {
    const NUM_POINTS = 2200;
    return random.inSphere(new Float32Array(NUM_POINTS*3), { radius: 1.15 });
  }, []);

  useFrame((_, delta) => {
    acc.current += delta;
    if (acc.current < 1 / 30) return;
    acc.current = 0;

    if (ref.current) {
      ref.current.rotation.x -= 0.0005;
      ref.current.rotation.y -= 0.0008;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#f272c8"
          size={0.0018}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
});

export default function StarsCanvas() {
  const dpr = useMemo(() => [1, 1.35], []);

  return (
    <Canvas
      camera={{ position: [0, 0, 1] }}
      dpr={dpr}
      frameloop="always"
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
    >
      <Stars />
    </Canvas>
  );
}
