// import React, { Suspense, useMemo, useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

// const Golem = React.memo(function Golem() {
//   const ref = useRef(null);
//   const gltf = useGLTF("/models/new.glb");

//   useFrame((_, delta) => {
//     if (ref.current) ref.current.rotation.y += delta * 0.25;
//   });

//   return <primitive ref={ref} object={gltf.scene} scale={1.65} position={[0, -1.1, 0]} />;
// });

// export default function ContactGolem() {
//   const dpr = useMemo(() => [1, 1.35], []);

//   return (
//     <Canvas
//       camera={{ position: [0, 1.4, 4.2], fov: 45, near: 0.1, far: 100 }}
//       dpr={dpr}
//       gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
//     >
//       <ambientLight intensity={0.7} />
//       <directionalLight position={[5, 10, 5]} intensity={1.3} />
//       <pointLight position={[-4, 2, 2]} intensity={0.6} />

//       <Suspense fallback={null}>
//         <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
//         <Golem />
//         <Preload all />
//       </Suspense>
//     </Canvas>
//   );
// }

// useGLTF.preload("/models/new.glb");
