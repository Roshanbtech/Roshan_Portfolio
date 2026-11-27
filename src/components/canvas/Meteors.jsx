/* eslint-disable react/prop-types */
import { useEffect, useMemo, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";

const meteorAnim = keyframes`
  0% {
    opacity: 0;
    transform: rotate(var(--angle, 215deg)) translateX(0);
  }
  10% {
    opacity: 1;
  }
  75% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: rotate(var(--angle, 215deg)) translateX(-560px);
  }
`;

const MeteorLayer = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
`;

const MeteorSpan = styled.span`
  pointer-events: none;
  position: absolute;
  width: 2.5px;
  height: 2.5px;
  border-radius: 50%;
  opacity: 0;
  background: ${({ $color }) => $color || "#9ca3af"};
  box-shadow: 0 0 8px 1px ${({ $color }) => $color || "#8b45ff"};
  will-change: transform, opacity;
  animation: ${meteorAnim} ${({ $duration }) => $duration}s linear infinite;
  animation-delay: ${({ $delay }) => $delay}s;
  animation-play-state: ${({ $running }) => ($running ? "running" : "paused")};
  top: ${({ $top }) => $top}%;
  left: ${({ $left }) => $left}px;

  & > div {
    position: absolute;
    top: 50%;
    left: 1px;
    width: 64px;
    height: 1.5px;
    background: linear-gradient(90deg, ${({ $color }) => $color || "#9ca3af"}, transparent);
    transform: translateY(-50%);
    border-radius: 2px;
  }
`;

export default function Meteors({
  number = 7,
  minDelay = 0.2,
  maxDelay = 2.4,
  minDuration = 3.2,
  maxDuration = 6.8,
  angle = 215,
  color = "#9ca3af",
}) {
  const layerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [w, setW] = useState(0);

  useEffect(() => {
    const update = () => setW(window.innerWidth || 0);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const meteors = useMemo(() => {
    if (!w) return [];
    return Array.from({ length: number }).map((_, i) => ({
      id: `${i}-${Math.random().toString(16).slice(2)}`,
      left: Math.floor(Math.random() * w),
      top: Math.random() * 82 + 4,
      delay: +(Math.random() * (maxDelay - minDelay) + minDelay).toFixed(2),
      duration: +(Math.random() * (maxDuration - minDuration) + minDuration).toFixed(2),
      angle,
      color,
    }));
  }, [w, number, minDelay, maxDelay, minDuration, maxDuration, angle, color]);

  return (
    <MeteorLayer ref={layerRef} aria-hidden="true">
      {meteors.map((m) => (
        <MeteorSpan
          key={m.id}
          $left={m.left}
          $top={m.top}
          $delay={m.delay}
          $duration={m.duration}
          $color={m.color}
          $running={inView}
          style={{ ["--angle"]: `${m.angle}deg` }}
        >
          <div />
        </MeteorSpan>
      ))}
    </MeteorLayer>
  );
}
