/* eslint-disable react/prop-types */
import { memo, useEffect, useMemo, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";

const wavePulse = keyframes`
  0%, 100% {
    opacity: 0.25;
    fill: transparent;
  }
  50% {
    opacity: 0.85;
    fill: rgba(139, 69, 255, 0.22);
  }
`;

const GridSVG = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  opacity: 0.28;
`;

const Square = styled.rect`
  stroke: ${({ theme }) => theme.primary || "#8b45ff"};
  stroke-width: 1.2;
  fill: transparent;
  animation: ${wavePulse} 3.6s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay}s;
  animation-play-state: ${({ $running }) => ($running ? "running" : "paused")};
  will-change: opacity;
`;

export const InteractiveGridPattern = memo(function InteractiveGridPattern({
  width = 32,
  height = 32,
  squares = [24, 7],
}) {
  const svgRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [horizontal, vertical] = squares;

  useEffect(() => {
    const el = svgRef.current;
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

  const cells = useMemo(() => {
    const count = horizontal * vertical;
    return Array.from({ length: count }, (_, idx) => {
      const col = idx % horizontal;
      const row = Math.floor(idx / horizontal);
      return {
        idx,
        x: col * width,
        y: row * height,
        delay: +(((col + row) % 10) * 0.28).toFixed(2),
      };
    });
  }, [horizontal, vertical, width, height]);

  return (
    <GridSVG ref={svgRef} width="100%" height="100%" aria-hidden="true">
      {cells.map((c) => (
        <Square
          key={c.idx}
          x={c.x}
          y={c.y}
          width={width}
          height={height}
          rx={6}
          $delay={c.delay}
          $running={inView}
        />
      ))}
    </GridSVG>
  );
});
