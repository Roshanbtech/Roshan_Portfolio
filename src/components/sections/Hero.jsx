import { Suspense, lazy } from "react";
import styled, { keyframes } from "styled-components";
import { Bio } from "../../data/constants";
import Typewriter from "typewriter-effect";
import HeroImg from "../../images/hero-portrait.png";
import HeroBgAnimation from "../HeroBgAnimation";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import {
  headContainerAnimation,
  headContentAnimation,
  headTextAnimation,
} from "../../utils/motion";

const StarCanvas = lazy(() => import("../canvas/StarsCanvas"));

const glowPulse = keyframes`
  0%, 100% {
    text-shadow: 0 0 12px rgba(139,69,255,0.6);
  }
  50% {
    text-shadow: 0 0 18px rgba(139,69,255,0.9);
  }
`;


const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const HeroContainer = styled.div`
  display: flex;
  justify-content: center;
  position: relative;
  padding: 80px 30px;
  z-index: 1;
  min-height: 100vh;
  min-height: 100dvh;

  @media (max-width: 960px) {
    padding: 66px 16px;
  }

  @media (max-width: 640px) {
    padding: 32px 16px;
  }

  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 95%, 0 100%);
`;

const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const HeroLeftContainer = styled.div`
  width: 100%;
  order: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 960px) {
    order: 2;
    align-items: center;
    text-align: center;
  }
`;

const HeroRightContainer = styled.div`
  width: 100%;
  order: 2;
  display: flex;
  justify-content: end;

  @media (max-width: 960px) {
    order: 1;
    justify-content: center;
    margin-bottom: 40px;
  }

  @media (max-width: 640px) {
    margin-bottom: 30px;
  }
`;

const Title = styled.h1`
  font-family: 'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 800;
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${fadeInUp} 0.8s ease-out;

  @media (max-width: 960px) {
    text-align: center;
  }
`;

const TextLoop = styled.div`
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-weight: 600;
  font-size: clamp(1.5rem, 3vw, 2rem);
  display: flex;
  align-items: center;
  gap: 12px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.4;
  margin-bottom: 16px;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;

  @media (max-width: 960px) {
    justify-content: center;
    flex-wrap: wrap;
  }

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const Span = styled.div`
  cursor: pointer;
  color: ${({ theme }) => theme.primary};
  animation: ${glowPulse} 2s ease-in-out infinite;
  font-weight: 700;
  
  .Typewriter__wrapper {
    font-family: inherit;
  }
  
  .Typewriter__cursor {
    font-weight: 300;
  }
`;

const SubTitle = styled.div`
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: clamp(1rem, 2vw, 1.25rem);
  line-height: 1.6;
  margin-bottom: 32px;
  color: ${({ theme }) => theme.text_primary}CC;
  font-weight: 400;
  max-width: 600px;
  animation: ${fadeInUp} 0.8s ease-out 0.4s both;

  @media (max-width: 960px) {
    text-align: center;
  }
`;

const ResumeButton = styled.a`
  font-family: 'Space Grotesk', sans-serif;
  -webkit-appearance: button;
  -moz-appearance: button;
  appearance: button;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  
  width: fit-content;
  min-width: 200px;
  padding: 16px 32px;
  
  background: linear-gradient(135deg, #8B45FF 0%, #FF006E 50%, #8B45FF 100%);
  background-size: 200% 200%;
  border-radius: 50px;
  border: 2px solid transparent;
  
  font-weight: 700;
  font-size: 18px;
  color: white;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  box-shadow: 
    0 8px 32px rgba(139, 69, 255, 0.3),
    0 4px 16px rgba(0, 0, 0, 0.2);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.6s;
  }

  &:hover {
    transform: translateY(-3px) scale(1.02);
    background-position: 100% 0;
    box-shadow: 
      0 16px 40px rgba(139, 69, 255, 0.4),
      0 8px 24px rgba(0, 0, 0, 0.3);
    
    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(-1px) scale(1.01);
  }
    
  @media (max-width: 640px) {
    padding: 14px 28px;
    font-size: 16px;
    min-width: 180px;
  }
  
  animation: ${fadeInUp} 0.8s ease-out 0.6s both;
`;

const pulseDot = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.35); opacity: 0.65; }
`;

const ImageContainer = styled.div`
  position: relative;
  animation: ${fadeInUp} 0.8s ease-out 0.3s both;

  &::before {
    content: '';
    position: absolute;
    inset: -18px;
    background: radial-gradient(
      circle at 50% 45%,
      rgba(139, 69, 255, 0.36) 0%,
      rgba(255, 0, 110, 0.16) 45%,
      transparent 72%
    );
    filter: blur(20px);
    border-radius: 36px;
    z-index: -1;
    animation: ${glowPulse} 4s ease-in-out infinite;
  }
`;

const PortraitStage = styled.div`
  position: relative;
  width: 360px;
  height: 368px;
  border-radius: 30px;
  overflow: hidden;
  border: 1.5px solid rgba(139, 69, 255, 0.48);
  background:
    radial-gradient(circle at 55% 28%, rgba(139, 69, 255, 0.34), transparent 58%),
    radial-gradient(circle at 22% 80%, rgba(255, 0, 110, 0.16), transparent 55%),
    linear-gradient(160deg, rgba(23, 25, 48, 0.92) 0%, rgba(10, 12, 26, 0.96) 100%);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 28px 28px;
    mask-image: radial-gradient(circle at 50% 45%, black 35%, transparent 80%);
    pointer-events: none;
  }

  @media (max-width: 640px) {
    width: 276px;
    height: 286px;
    border-radius: 24px;
  }
`;

const Img = styled.img`
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  padding-top: 10px;
  object-fit: contain;
  object-position: center bottom;
  filter: drop-shadow(0 18px 30px rgba(0, 0, 0, 0.6));
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);

  ${PortraitStage}:hover & {
    transform: scale(1.035) translateY(-4px);
  }
`;

const StatusPill = styled.div`
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(12, 14, 28, 0.72);
  border: 1px solid rgba(139, 69, 255, 0.45);
  backdrop-filter: blur(10px);
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);

  &::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 8px #22c55e;
    animation: ${pulseDot} 2s ease-in-out infinite;
  }
`;

const BottomOverlay = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  padding: 36px 16px 14px;
  background: linear-gradient(to top, rgba(9, 11, 24, 0.96) 28%, rgba(9, 11, 24, 0.55) 70%, transparent 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  @media (max-width: 640px) {
    padding: 28px 12px 12px;
  }
`;

const PortraitMeta = styled.div`
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  font-size: 12.5px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.25;

  span {
    display: block;
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_secondary};
  }
`;

const StackChip = styled.div`
  font-family: 'JetBrains Mono', monospace;
  font-size: 10.5px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(139, 69, 255, 0.2);
  border: 1px solid rgba(139, 69, 255, 0.45);
  color: ${({ theme }) => theme.text_primary};
  white-space: nowrap;
`;

const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: end;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  padding: 0 30px;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0;
  }
`;

const FloatingElements = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  
  &::before,
  &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    background: linear-gradient(45deg, ${({ theme }) => theme.primary}40, transparent);
    animation: float 6s ease-in-out infinite;
  }
  
  &::before {
    width: 200px;
    height: 200px;
    top: 20%;
    left: 10%;
    animation-delay: 0s;
  }
  
  &::after {
    width: 150px;
    height: 150px;
    bottom: 20%;
    right: 10%;
    animation-delay: -3s;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(180deg); }
  }
`;

const Hero = () => {
  return (
    <div id="About">
      <HeroContainer>
        <HeroBg>
          <Suspense fallback={null}>
            <StarCanvas />
          </Suspense>
          <HeroBgAnimation />
          <FloatingElements />
        </HeroBg>

        <motion.div {...headContainerAnimation}>
          <HeroInnerContainer>
            <HeroLeftContainer>
              <motion.div {...headTextAnimation}>
                <Title>
                  Hi, I am <br /> {Bio.name}
                </Title>
                <TextLoop>
                  I am a
                  <Span>
                    <Typewriter
                      options={{
                        strings: Bio.roles,
                        autoStart: true,
                        loop: true,
                        delay: 75,
                        deleteSpeed: 50,
                      }}
                    />
                  </Span>
                </TextLoop>
              </motion.div>

              <motion.div {...headContentAnimation}>
                <SubTitle>{Bio.description}</SubTitle>
              </motion.div>

              <ResumeButton href={Bio.resume} target="_blank" rel="noopener noreferrer">
                Check Resume
              </ResumeButton>
            </HeroLeftContainer>
            
            <HeroRightContainer>
              <motion.div {...headContentAnimation}>
                <ImageContainer>
                  <Tilt
                    options={{
                      max: 12,
                      scale: 1.03,
                      speed: 400,
                    }}
                  >
                    <PortraitStage>
                      <StatusPill>SDET • Full Stack</StatusPill>
                      <Img src={HeroImg} alt={Bio.name} decoding="async" fetchPriority="high" />
                      <BottomOverlay>
                        <PortraitMeta>
                          Experion Technologies
                          <span>Associate Software Quality Engineer</span>
                        </PortraitMeta>
                        <StackChip>Playwright • MERN</StackChip>
                      </BottomOverlay>
                    </PortraitStage>
                  </Tilt>
                </ImageContainer>
              </motion.div>
            </HeroRightContainer>
          </HeroInnerContainer>
        </motion.div>
      </HeroContainer>
    </div>
  );
};

export default Hero;