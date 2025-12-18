import React, { Suspense, useEffect, useState } from "react";
import styled from "styled-components";
import Meteors from "./Meteors";
import StarsCanvas from "./StarsCanvas";

const Wrapper = styled.div`
  width: 100vw;
  height: 100vh;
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

const useDeferredMount = (delayMs = 600) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timerId = null;
    let idleId = null;

    const start = () => {
      timerId = window.setTimeout(() => setReady(true), delayMs);
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(start, { timeout: 1500 });
      return () => {
        if (idleId) window.cancelIdleCallback(idleId);
        if (timerId) window.clearTimeout(timerId);
      };
    }

    start();
    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, [delayMs]);

  return ready;
};

const usePageVisible = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    onChange();
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return visible;
};

export default function StarsBackground() {
  const isMobile = useIsMobile(800);
  const deferred = useDeferredMount(600);
  const pageVisible = usePageVisible();

  if (isMobile) {
    return (
      <Wrapper>
        <Meteors number={7} color="#8b45ff" angle={220} />
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      {deferred && pageVisible ? (
        <Suspense fallback={null}>
          <StarsCanvas />
        </Suspense>
      ) : null}
    </Wrapper>
  );
}
