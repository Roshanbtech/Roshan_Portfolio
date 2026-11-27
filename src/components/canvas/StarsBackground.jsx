import { Suspense, lazy, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Meteors from "./Meteors";

const StarsCanvas = lazy(() => import("./StarsCanvas"));

const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
`;

const useIsMobile = (breakpoint = 800) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < breakpoint);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [breakpoint]);

  return isMobile;
};

export default function StarsBackground() {
  const wrapperRef = useRef(null);
  const isMobile = useIsMobile(800);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => (typeof document === "undefined" ? true : !document.hidden)
  );

  useEffect(() => {
    const onChange = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "220px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (isMobile) {
    return (
      <Wrapper ref={wrapperRef}>
        {inView ? <Meteors number={6} color="#8b45ff" angle={220} /> : null}
      </Wrapper>
    );
  }

  return (
    <Wrapper ref={wrapperRef}>
      {inView && pageVisible ? (
        <Suspense fallback={null}>
          <StarsCanvas />
        </Suspense>
      ) : null}
    </Wrapper>
  );
}
