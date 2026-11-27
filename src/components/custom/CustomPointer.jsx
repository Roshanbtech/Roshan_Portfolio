import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { motion, useMotionValue, useSpring } from "framer-motion";

const Cursor = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 20px;
  height: 20px;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  will-change: transform;
`;

const SvgCircle = styled.svg`
  display: block;
  width: 20px;
  height: 20px;
`;

const isInteractive = (el) => {
  if (!el || el === document.documentElement) return false;
  const tag = el.tagName;
  if (tag === "A" || tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (el.getAttribute?.("role") === "button") return true;
  if (el.classList?.contains("cursor-pointer")) return true;
  // If you use Tailwind
  if (el.classList?.contains("cursor-pointer")) return true;
  return false;
};

export default function CustomPointer() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Slightly lower stiffness/damping can feel smoother on low-end devices
  const springX = useSpring(cursorX, { stiffness: 380, damping: 34, mass: 0.6 });
  const springY = useSpring(cursorY, { stiffness: 380, damping: 34, mass: 0.6 });

  const [showCursor, setShowCursor] = useState(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return finePointer && !reduceMotion;
  });
  const [isPointer, setIsPointer] = useState(false);

  // Refs to prevent expensive state churn
  const rafRef = useRef(null);
  const latestPos = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(true);
  const pointerRef = useRef(false);

  useEffect(() => {
    const onTouchStart = () => setShowCursor(false);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    return () => window.removeEventListener("touchstart", onTouchStart);
  }, []);

  useEffect(() => {
    if (!showCursor) return;

    const onPointerMove = (e) => {
      visibleRef.current = true;
      latestPos.current.x = e.clientX - 10;
      latestPos.current.y = e.clientY - 10;

      // Start a single RAF loop (don’t cancel/restart every time)
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          cursorX.set(latestPos.current.x);
          cursorY.set(latestPos.current.y);
        });
      }
    };

    const onPointerOver = (e) => {
      const interactive = isInteractive(e.target);
      if (interactive !== pointerRef.current) {
        pointerRef.current = interactive;
        setIsPointer(interactive); // only updates when it actually changes
      }
    };

    const onPointerOutWindow = (e) => {
      // Cursor leaves the document/window
      if (!e.relatedTarget) {
        visibleRef.current = false;
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("mouseout", onPointerOutWindow);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("mouseout", onPointerOutWindow);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [showCursor, cursorX, cursorY]);

  if (!showCursor) return null;

  return (
    <Cursor
      style={{
        x: springX,
        y: springY,
        scale: isPointer ? 1.18 : 1,
        opacity: visibleRef.current ? 1 : 0,
      }}
    >
      <SvgCircle viewBox="0 0 20 20">
        <circle
          cx="10"
          cy="10"
          r="8"
          fill={isPointer ? "#fff" : "#8b45ff"}
          stroke={isPointer ? "#8b45ff" : "#fff"}
          strokeWidth="2"
        />
        <circle cx="10" cy="10" r="3" fill={isPointer ? "#8b45ff" : "#fff"} />
      </SvgCircle>
    </Cursor>
  );
}
