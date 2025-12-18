import React, { useEffect, useMemo, useState } from "react";
import styled, { keyframes } from "styled-components";

const meteorAnim = keyframes`
  0% { opacity: 1; transform: rotate(var(--angle, 215deg)) translateX(0); }
  70% { opacity: 1; }
  100% { opacity: 0; transform: rotate(var(--angle, 215deg)) translateX(-520px); }
`;

const MeteorSpan = styled.span`
  pointer-events: none;
  position: absolute;
  width: 2px;
  height: 2px;
  border-radius: 50%;
  background: ${({ $color }) => $color || "#9ca3af"};
  box-shadow: 0 0 0 1px #ffffff10;
  z-index: 1;
  will-change: transform, opacity;
  animation: ${meteorAnim} ${({ $duration }) => $duration}s linear infinite;
  animation-delay: ${({ $delay }) => $delay}s;
  top: ${({ $top }) => $top}%;
  left: ${({ $left }) => $left}px;

  & > div {
    position: absolute;
    top: 50%;
    left: 1px;
    width: 52px;
    height: 1px;
    background: linear-gradient(90deg, ${({ $color }) => $color || "#9ca3af"}, transparent);
    transform: translateY(-50%);
    border-radius: 2px;
    z-index: -1;
  }
`;

export default function Meteors({
  number = 7,
  minDelay = 0.4,
  maxDelay = 1.8,
  minDuration = 3.5,
  maxDuration = 7.5,
  angle = 215,
  color = "#9ca3af",
}) {
  const [w, setW] = useState(0);

  useEffect(() => {
    const update = () => setW(window.innerWidth || 0);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const meteors = useMemo(() => {
    if (!w) return [];
    return Array.from({ length: number }).map((_, i) => ({
      id: `${i}-${Math.random().toString(16).slice(2)}`,
      left: Math.floor(Math.random() * w),
      top: Math.random() * 80 + 5,
      delay: +(Math.random() * (maxDelay - minDelay) + minDelay).toFixed(2),
      duration: +(Math.random() * (maxDuration - minDuration) + minDuration).toFixed(2),
      angle,
      color,
    }));
  }, [w, number, minDelay, maxDelay, minDuration, maxDuration, angle, color]);

  return (
    <>
      {meteors.map((m) => (
        <MeteorSpan
          key={m.id}
          $left={m.left}
          $top={m.top}
          $delay={m.delay}
          $duration={m.duration}
          $color={m.color}
          style={{ ["--angle"]: `${m.angle}deg` }}
        >
          <div />
        </MeteorSpan>
      ))}
    </>
  );
}
