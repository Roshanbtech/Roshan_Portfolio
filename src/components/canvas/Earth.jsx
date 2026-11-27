/* eslint-disable react/no-unknown-property, react/prop-types */
import { Suspense, memo, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const Earth = memo(function Earth({ active }) {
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
    if (!active || !meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.35;
    invalidate();
  });

  return <primitive ref={meshRef} object={earth.scene} scale={3} position-y={0} />;
});

const EarthCanvas = () => {
  const hostRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(
    () => (typeof document === "undefined" ? true : !document.hidden)
  );

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
  const active = inView && tabVisible;

  return (
    <div ref={hostRef} style={{ width: "100%", height: "100%" }}>
      <Canvas frameloop={active ? "demand" : "never"} dpr={dpr} gl={glConfig} camera={cameraConfig}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[-5, 5, 2]} intensity={1.0} color="#ffffff" />

        <Suspense fallback={null}>
          <OrbitControls
            autoRotate={active}
            autoRotateSpeed={0.5}
            enableZoom={false}
            enableDamping
            dampingFactor={0.06}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <Earth active={active} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default EarthCanvas;
