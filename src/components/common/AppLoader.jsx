/* eslint-disable react/prop-types */
import { useEffect } from "react";
import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
`;

const glow = keyframes`
  0%, 100% { filter: drop-shadow(0 0 10px rgba(139, 69, 255, 0.35)); }
  50% { filter: drop-shadow(0 0 18px rgba(139, 69, 255, 0.65)); }
`;

const dotWave = keyframes`
  0% { transform: translateY(0); opacity: 0.5; }
  50% { transform: translateY(-6px); opacity: 1; }
  100% { transform: translateY(0); opacity: 0.5; }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(900px 420px at 50% 30%, rgba(139, 69, 255, 0.18), transparent 60%),
    linear-gradient(180deg, rgba(8, 10, 18, 0.96), rgba(10, 12, 22, 0.98));
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
`;

const Card = styled.div`
  padding: 36px 30px;
  border-radius: 22px;
  background: rgba(17, 25, 40, 0.55);
  border: 1px solid rgba(139, 69, 255, 0.22);
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.55),
    0 0 40px rgba(139, 69, 255, 0.12);
  text-align: center;
  animation: ${fadeIn} 300ms ease-out;
`;

const Title = styled.div`
  font-weight: 900;
  font-size: clamp(2.2rem, 4vw, 3rem);
  line-height: 1.05;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #ffffff, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${glow} 2.2s ease-in-out infinite;
`;

const Sub = styled.div`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.75);
  letter-spacing: 0.2px;
`;

const Dots = styled.span`
  display: inline-flex;
  margin-left: 6px;
  gap: 4px;
`;

const Dot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary};
  animation: ${dotWave} 900ms ease-in-out infinite;
  animation-delay: ${({ $d }) => $d}ms;
`;

export default function AppLoader({
  title = "Roshan Reji",
  subtitle = "Wanna know more about Roshan",
  minDurationMs = 700,
  onDone,
}) {
  useEffect(() => {
    const t = setTimeout(() => onDone?.(), minDurationMs);
    return () => clearTimeout(t);
  }, [minDurationMs, onDone]);

  return (
    <Backdrop role="status" aria-label="Loading">
      <Card>
        <Title>{title}</Title>
        <Sub>
          {subtitle}
          <Dots aria-hidden>
            <Dot $d={0} />
            <Dot $d={140} />
            <Dot $d={280} />
          </Dots>
        </Sub>
      </Card>
    </Backdrop>
  );
}
