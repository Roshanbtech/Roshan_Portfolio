/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const FRAME_COUNT = 50;
const FRAME_URLS = Array.from({ length: FRAME_COUNT }, (_, i) => {
  const num = String(i + 1).padStart(3, "0");
  return `/images/ranger-frames/ezgif-frame-${num}.webp`;
});

const PROC_W = 320;
const PROC_H = 180;

/**
 * Removes the outer dark background via edge flood-fill while keeping the
 * ranger's dark suit interior intact, strips the bottom-right corner mark,
 * and applies a soft elliptical edge fade so energy waves blend cleanly.
 */
function keyOutBackground(img) {
  const off = document.createElement("canvas");
  off.width = PROC_W;
  off.height = PROC_H;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return off;

  ctx.drawImage(img, 0, 0, PROC_W, PROC_H);
  const imageData = ctx.getImageData(0, 0, PROC_W, PROC_H);
  const data = imageData.data;

  // Clear small watermark region in bottom-right corner
  for (let y = Math.floor(PROC_H * 0.74); y < PROC_H; y++) {
    for (let x = Math.floor(PROC_W * 0.84); x < PROC_W; x++) {
      const idx = (y * PROC_W + x) * 4;
      const max = Math.max(data[idx], data[idx + 1], data[idx + 2]);
      if (max < 135) {
        data[idx + 3] = 0;
      }
    }
  }

  // Edge flood-fill to turn outer black/near-black backdrop transparent
  const total = PROC_W * PROC_H;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const enqueue = (x, y) => {
    const pos = y * PROC_W + x;
    if (!visited[pos]) {
      visited[pos] = 1;
      queue[tail++] = pos;
    }
  };

  for (let x = 0; x < PROC_W; x++) {
    enqueue(x, 0);
    enqueue(x, PROC_H - 1);
  }
  for (let y = 0; y < PROC_H; y++) {
    enqueue(0, y);
    enqueue(PROC_W - 1, y);
  }

  while (head < tail) {
    const pos = queue[head++];
    const idx = pos * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const max = Math.max(r, g, b);

    if (max < 30) {
      data[idx + 3] = 0;
      const x = pos % PROC_W;
      const y = (pos - x) / PROC_W;
      if (x > 0) enqueue(x - 1, y);
      if (x < PROC_W - 1) enqueue(x + 1, y);
      if (y > 0) enqueue(x, y - 1);
      if (y < PROC_H - 1) enqueue(x, y + 1);
    } else if (max < 68) {
      // Smoothly feather outer purple glow into transparency
      const alpha = Math.round(((max - 30) / 38) * 255);
      if (alpha < data[idx + 3]) data[idx + 3] = alpha;
    }
  }

  ctx.putImageData(imageData, 0, 0);

  // Soft elliptical mask so wide energy bursts fade smoothly without rectangular edges
  ctx.globalCompositeOperation = "destination-in";
  const grad = ctx.createRadialGradient(
    PROC_W * 0.48,
    PROC_H * 0.5,
    PROC_H * 0.24,
    PROC_W * 0.48,
    PROC_H * 0.5,
    PROC_W * 0.49
  );
  grad.addColorStop(0, "rgba(0, 0, 0, 1)");
  grad.addColorStop(0.72, "rgba(0, 0, 0, 0.94)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PROC_W, PROC_H);
  ctx.globalCompositeOperation = "source-over";

  return off;
}

const Wrapper = styled(motion.div)`
  position: fixed;
  right: 12px;
  bottom: calc(10px + env(safe-area-inset-bottom, 0px));
  z-index: 9998;
  display: flex;
  flex-direction: column;
  align-items: center;
  user-select: none;
  touch-action: none;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }

  @media (max-width: 640px) {
    right: 8px;
    bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  }
`;

const SpeechBubble = styled(motion.button)`
  margin-bottom: -6px;
  padding: 5px 10px;
  border-radius: 9px;
  border: 1px solid rgba(168, 85, 247, 0.55);
  background: rgba(11, 14, 26, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #f3e8ff;
  font-family: "JetBrains Mono", "Fira Code", "Courier New", monospace;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  position: relative;
  z-index: 2;
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.45),
    0 0 12px rgba(139, 69, 255, 0.35);

  &::after {
    content: "";
    position: absolute;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
    width: 8px;
    height: 8px;
    background: rgba(11, 14, 26, 0.92);
    border-right: 1px solid rgba(168, 85, 247, 0.55);
    border-bottom: 1px solid rgba(168, 85, 247, 0.55);
  }

  span {
    color: #4ade80;
  }

  @media (max-width: 640px) {
    font-size: 9.5px;
    padding: 4px 8px;
  }
`;

const CharacterBox = styled(motion.div)`
  width: 240px;
  height: 135px;
  display: grid;
  place-items: center;
  background: transparent;

  @media (max-width: 640px) {
    width: 176px;
    height: 99px;
  }
`;

const SpriteCanvas = styled.canvas`
  width: 100%;
  height: 100%;
  display: block;
  background: transparent;
  filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.5));
`;

const PROMPTS = [
  "Open Terminal Chat",
  "Ask Roshan's Stack",
  "Drag Me Anywhere!",
];

export default function VioletRangerCompanion({ chatOpen, onOpenChat }) {
  const canvasRef = useRef(null);
  const framesRef = useRef(new Array(FRAME_COUNT).fill(null));
  const frameIdxRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);

  const [promptIdx, setPromptIdx] = useState(0);
  const [bounds, setBounds] = useState({ left: -600, right: 60, top: -500, bottom: 16 });

  useEffect(() => {
    const updateBounds = () => {
      setBounds({
        left: -(window.innerWidth - 250),
        right: 12,
        top: -(window.innerHeight - 170),
        bottom: 12,
      });
    };
    updateBounds();
    window.addEventListener("resize", updateBounds, { passive: true });
    return () => window.removeEventListener("resize", updateBounds);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setPromptIdx((i) => (i + 1) % PROMPTS.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  // Load and transparently key out each frame sequentially in small batches
  useEffect(() => {
    let cancelled = false;

    const loadFrame = (index) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (!cancelled) {
            framesRef.current[index] = keyOutBackground(img);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = FRAME_URLS[index];
      });

    (async () => {
      await loadFrame(0);
      const batchSize = 4;
      for (let i = 1; i < FRAME_COUNT && !cancelled; i += batchSize) {
        const batch = [];
        for (let j = i; j < Math.min(i + batchSize, FRAME_COUNT); j++) {
          batch.push(loadFrame(j));
        }
        await Promise.all(batch);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Draw pre-keyed transparent frames directly onto canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = PROC_W;
    canvas.height = PROC_H;

    let rafId = 0;
    let lastTime = 0;

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;

      const interval = isHoveredRef.current ? 36 : 48;
      if (now - lastTime < interval) return;
      lastTime = now;

      const frames = framesRef.current;
      let idx = frameIdxRef.current;
      if (!frames[idx]) idx = 0;

      const frameCanvas = frames[idx];
      if (frameCanvas) {
        ctx.clearRect(0, 0, PROC_W, PROC_H);
        ctx.drawImage(frameCanvas, 0, 0, PROC_W, PROC_H);
      }

      const nextIdx = (idx + 1) % FRAME_COUNT;
      frameIdxRef.current = frames[nextIdx] ? nextIdx : 0;
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleTap = () => {
    if (isDraggingRef.current) return;
    frameIdxRef.current = 14;
    onOpenChat?.();
  };

  return (
    <Wrapper
      drag
      dragMomentum={false}
      dragElastic={0.08}
      dragConstraints={bounds}
      onDragStart={() => {
        isDraggingRef.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDraggingRef.current = false;
        }, 120);
      }}
      whileDrag={{ scale: 1.06 }}
      title="Drag to move or tap to open terminal chat"
    >
      {!chatOpen ? (
        <SpeechBubble
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleTap();
          }}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
        >
          <span>$ </span>
          {PROMPTS[promptIdx]}
        </SpeechBubble>
      ) : null}

      <CharacterBox
        onClick={handleTap}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        whileHover={{ scale: 1.05 }}
      >
        <SpriteCanvas ref={canvasRef} />
      </CharacterBox>
    </Wrapper>
  );
}
