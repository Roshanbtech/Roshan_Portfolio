import React, { useEffect, useMemo, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";

const eq = keyframes`
  0% { transform: scaleY(0.35); opacity: 0.7; }
  50% { transform: scaleY(1.0); opacity: 1; }
  100% { transform: scaleY(0.45); opacity: 0.8; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 0 rgba(139,69,255,0); }
  50% { box-shadow: 0 0 22px rgba(139,69,255,0.35); }
`;

const Wrapper = styled.button`
  position: fixed;
  left: 16px;
  bottom: 16px;
  z-index: 9999;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  border: 1px solid rgba(139, 69, 255, 0.42);
  background: linear-gradient(
    180deg,
    rgba(25, 12, 48, 0.82),
    rgba(10, 6, 25, 0.86)
  );
  backdrop-filter: blur(10px);
  cursor: pointer;
  display: grid;
  place-items: center;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
  transition: transform 120ms ease, border-color 120ms ease, background 120ms ease;

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(139, 69, 255, 0.65);
    background: linear-gradient(
      180deg,
      rgba(35, 16, 70, 0.84),
      rgba(10, 6, 25, 0.86)
    );
  }

  &:active {
    transform: translateY(0px);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(139, 69, 255, 0.25), 0 16px 40px rgba(0,0,0,0.5);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Inner = styled.div`
  width: 36px;
  height: 36px;
  position: relative;
  display: grid;
  place-items: center;
`;

const GlowRing = styled.div`
  position: absolute;
  inset: -6px;
  border-radius: 999px;
  background: radial-gradient(
    circle at 30% 20%,
    rgba(139, 69, 255, 0.40),
    transparent 55%
  );
  opacity: ${({ $active }) => ($active ? 1 : 0.55)};
  animation: ${({ $active }) => ($active ? glow : "none")} 1.2s ease-in-out infinite;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const EqBars = styled.div`
  position: absolute;
  right: -2px;
  bottom: 2px;
  display: flex;
  gap: 2px;
  align-items: flex-end;
  height: 14px;
`;

const Bar = styled.span`
  width: 3px;
  height: 10px;
  border-radius: 3px;
  background: rgba(139, 69, 255, 0.95);
  transform-origin: bottom;
  opacity: ${({ $active }) => ($active ? 1 : 0.45)};
  animation: ${({ $active }) => ($active ? eq : "none")} 0.9s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay}s;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Hint = styled.div`
  position: absolute;
  top: -34px;
  left: 50%;
  transform: translateX(-50%);
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: rgba(245, 240, 255, 0.9);
  background: rgba(10, 6, 25, 0.85);
  border: 1px solid rgba(139, 69, 255, 0.25);
  white-space: nowrap;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  pointer-events: none;
  transition: opacity 140ms ease;
`;

function SpeakerIcon({ muted }) {
  // Lightweight inline SVG (no extra deps)
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 5L7 9H4v6h3l4 4V5z"
        stroke={muted ? "rgba(245,240,255,0.75)" : "rgba(245,240,255,0.95)"}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {!muted ? (
        <>
          <path
            d="M15.5 8.5c1.1 1.1 1.1 5.9 0 7"
            stroke="rgba(139,69,255,0.95)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18 6c2.2 2.2 2.2 9.8 0 12"
            stroke="rgba(139,69,255,0.6)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      ) : (
        <path
          d="M16.5 9.2l4.2 4.2M20.7 9.2l-4.2 4.2"
          stroke="rgba(139,69,255,0.85)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default function AmbientAudio({
  src = "/audio/music.mp3",
  defaultVolume = 0.16, // keep subtle
  remember = true,
}) {
  const audioRef = useRef(null);
  const fadingRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);

  const storageKey = useMemo(() => "rv_portfolio_audio_playing", []);

  // Setup audio once
  useEffect(() => {
    if (!audioRef.current) return;
    const a = audioRef.current;
    a.loop = true;
    a.preload = "none"; // don’t fetch MP3 until user plays
    a.volume = 0; // start silent for fade-in
  }, []);

  // Restore previous state (optional)
  useEffect(() => {
    if (!remember) return;
    const saved = localStorage.getItem(storageKey);
    if (saved === "1") {
      // Do NOT autoplay. We only show “ready” state; user must click.
      // If you want, you can set a subtle hint like "Tap to resume".
      // We'll keep it simple: do nothing.
    }
  }, [remember, storageKey]);

  // Pause when tab is hidden
  useEffect(() => {
    const onVis = () => {
      if (document.hidden && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setPlaying(false);
        if (remember) localStorage.setItem(storageKey, "0");
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [remember, storageKey]);

  const fadeVolume = async (target, ms = 260) => {
    const a = audioRef.current;
    if (!a || fadingRef.current) return;
    fadingRef.current = true;

    const start = a.volume ?? 0;
    const delta = target - start;
    const steps = 16;
    const stepMs = Math.max(10, Math.floor(ms / steps));

    for (let i = 1; i <= steps; i++) {
      await new Promise((r) => setTimeout(r, stepMs));
      a.volume = +(start + (delta * i) / steps).toFixed(3);
    }

    fadingRef.current = false;
  };

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;

    try {
      if (playing) {
        await fadeVolume(0, 200);
        a.pause();
        setPlaying(false);
        if (remember) localStorage.setItem(storageKey, "0");
      } else {
        // set src lazily if you want to delay even more; here it’s already set on the element
        await a.play(); // user-initiated
        await fadeVolume(defaultVolume, 260);
        setPlaying(true);
        if (remember) localStorage.setItem(storageKey, "1");
      }
    } catch {
      // Browser might block if not user-initiated (should be fine on click)
      setPlaying(false);
      if (remember) localStorage.setItem(storageKey, "0");
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} />
      <Wrapper
        type="button"
        onClick={toggle}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        aria-label={playing ? "Pause background audio" : "Play background audio"}
        aria-pressed={playing}
      >
        <Hint $show={hover}>{playing ? "Audio: ON" : "Audio: OFF"}</Hint>

        <Inner>
          <GlowRing $active={playing} />
          <SpeakerIcon muted={!playing} />

          {/* Equalizer accent (only animates when playing) */}
          <EqBars aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <Bar key={i} $active={playing} $delay={i * 0.12} />
            ))}
          </EqBars>
        </Inner>
      </Wrapper>
    </>
  );
}
