import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const Earth = React.memo(function Earth() {
  const meshRef = useRef(null);
  const { invalidate } = useThree();
  const earth = useGLTF("/planet/scene.gltf");

  const enhancedMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D8BFD8").lerp(new THREE.Color("#C0C0C0"), 0.5),
      emissive: new THREE.Color("#8A2BE2"),
      emissiveIntensity: 0.35,
      metalness: 0.55,
      roughness: 0.45,
    });
  }, []);

  useEffect(() => {
    if (!earth?.scene) return;

    earth.scene.traverse((node) => {
      if (node && node.isMesh) {
        node.material = enhancedMaterial;
        node.castShadow = false;
        node.receiveShadow = false;
      }
    });
  }, [earth, enhancedMaterial]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.35;
      invalidate();
    }
  });

  return <primitive ref={meshRef} object={earth.scene} scale={3} position-y={0} />;
});

const EarthCanvas = () => {
  const cameraConfig = useMemo(
    () => ({ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }),
    []
  );

  const glConfig = useMemo(
    () => ({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    }),
    []
  );

  const dpr = useMemo(() => [1, 1.35], []);

  return (
    <Canvas frameloop="demand" dpr={dpr} gl={glConfig} camera={cameraConfig}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-5, 5, 2]} intensity={1.0} color="#ffffff" />

      <Suspense fallback={null}>
        <OrbitControls
          autoRotate
          autoRotateSpeed={0.5}
          enableZoom={false}
          enableDamping
          dampingFactor={0.06}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />
        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;

useGLTF.preload("/planet/scene.gltf");
