/* eslint-disable react/prop-types */
import { useEffect, useMemo, useState, memo } from "react";
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import { skills } from "../../data/constants";
import Meteors from "../canvas/Meteors";
import { InteractiveGridPattern } from "../canvas/Grid";

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(26px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-14px) rotate(180deg); }
`;

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 80px 30px;
  overflow: hidden;
  min-height: 100vh;
  min-height: 100dvh;

  @media (max-width: 960px) {
    padding: 66px 16px;
  }

  @media (max-width: 640px) {
    padding: 32px 16px;
  }

  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    background: linear-gradient(45deg, ${({ theme }) => theme.primary}40, transparent);
    animation: ${float} 10s ease-in-out infinite;
    pointer-events: none;
    opacity: 0.75;
    filter: blur(2px);
  }

  &::before {
    width: 300px;
    height: 300px;
    top: 12%;
    left: -150px;
    animation-delay: 0s;
  }

  &::after {
    width: 210px;
    height: 210px;
    bottom: 14%;
    right: -105px;
    animation-delay: -5s;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before,
    &::after {
      animation: none;
    }
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1100px;
  gap: 20px;
  z-index: 2;
`;

const Title = styled.h2`
  font-family: "Space Grotesk", "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 800;
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
  text-align: center;

  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  animation: ${fadeInUp} 0.7s ease-out;
`;

const Desc = styled.div`
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: clamp(1rem, 2vw, 1.25rem);
  line-height: 1.6;
  margin-bottom: 32px;
  color: ${({ theme }) => theme.text_primary}CC;
  font-weight: 400;
  max-width: 640px;
  text-align: center;
  animation: ${fadeInUp} 0.7s ease-out 0.12s both;

  @media (max-width: 768px) {
    margin-bottom: 26px;
  }
`;

const SkillsContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  justify-content: center;
  margin-top: 18px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled.div`
  background: rgba(17, 25, 40, 0.26);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(139, 69, 255, 0.22);
  border-radius: 20px;
  padding: 32px 24px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 280px;

  box-shadow:
    0 14px 34px rgba(0, 0, 0, 0.46),
    0 0 0 1px rgba(255, 255, 255, 0.03) inset;

  transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease, background 0.24s ease;
  will-change: transform;

  animation: ${fadeInUp} 0.65s ease-out calc(0.08s * var(--index)) both;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(139, 69, 255, 0.08),
      rgba(255, 0, 110, 0.06),
      rgba(139, 69, 255, 0.05)
    );
    opacity: 0;
    transition: opacity 0.24s ease;
    border-radius: 20px;
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.04), transparent);
    transform: translateX(-120%) skewX(-18deg);
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(139, 69, 255, 0.45);
    box-shadow:
      0 18px 46px rgba(0, 0, 0, 0.52),
      0 0 22px rgba(139, 69, 255, 0.14);
    background: rgba(17, 25, 40, 0.22);
  }

  &:hover::before {
    opacity: 1;
  }

  &:hover::after {
    opacity: 1;
    animation: ${fadeInUp} 0.35s ease-out;
  }

  & > * {
    position: relative;
    z-index: 2;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
    &:hover {
      transform: none;
    }
    &::after {
      display: none;
    }
  }
`;

const GifBackground = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 20px;
  opacity: 0.55;
  background: ${({ bg }) => (bg ? `url(${bg}) center/cover no-repeat` : "none")};
  pointer-events: none;
`;

const CardOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom right,
    rgba(17, 25, 40, 0.28) 65%,
    rgba(139, 69, 255, 0.08) 100%
  );
  border-radius: 20px;
  z-index: 1;
  pointer-events: none;
`;

const SkillTitle = styled.div`
  font-family: "Space Grotesk", sans-serif;
  font-size: clamp(1.25rem, 2.5vw, 1.5rem);
  font-weight: 700;
  margin-bottom: 20px;
  text-align: center;
  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.01em;
`;

const SkillList = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  flex: 1;
  align-content: flex-start;
`;

const SkillItem = styled.div`
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
  background: rgba(139, 69, 255, 0.1);
  border: 1px solid rgba(139, 69, 255, 0.26);
  border-radius: 50px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  white-space: nowrap;
  cursor: default;

  &:hover {
    color: ${({ theme }) => theme.primary};
    background: rgba(139, 69, 255, 0.16);
    border-color: rgba(139, 69, 255, 0.55);
    transform: translateY(-2px);
    box-shadow: 0 10px 18px rgba(0, 0, 0, 0.26), 0 0 14px rgba(139, 69, 255, 0.16);
  }

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 8px 14px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover {
      transform: none;
    }
  }
`;

const SkillImage = styled.img`
  width: 18px;
  height: 18px;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
  transition: transform 0.2s ease, filter 0.2s ease;

  ${SkillItem}:hover & {
    transform: scale(1.12);
    filter: drop-shadow(0 4px 8px rgba(139, 69, 255, 0.3));
  }
`;

const useIsMobile = (breakpoint = 900) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < breakpoint);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [breakpoint]);

  return isMobile;
};

const SkillCardBlock = memo(function SkillCardBlock({ skill, index, tiltOptions, useTilt }) {
  const cardBody = (
    <SkillCard style={{ "--index": index }}>
      {skill.bgGif ? <GifBackground bg={skill.bgGif} /> : null}
      <CardOverlay />
      <SkillTitle>{skill.title}</SkillTitle>
      <SkillList>
        {skill.skills.map((item) => (
          <SkillItem key={item.name}>
            <SkillImage src={item.image} alt={item.name} loading="lazy" decoding="async" />
            {item.name}
          </SkillItem>
        ))}
      </SkillList>
    </SkillCard>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3), ease: "easeOut" }}
      style={{ height: "100%" }}
    >
      {useTilt ? <Tilt options={tiltOptions}>{cardBody}</Tilt> : cardBody}
    </motion.div>
  );
});

const Skills = () => {
  const isMobile = useIsMobile(900);

  const tiltOptions = useMemo(
    () => ({
      max: 12,
      scale: 1.03,
      speed: 350,
      glare: false,
    }),
    []
  );

  return (
    <Container id="Skills">
      <InteractiveGridPattern />
      {!isMobile ? <Meteors number={12} color="#8b45ff" angle={220} /> : null}

      <Wrapper>
        <Title>Skills</Title>
        <Desc>Here are some of my skills on which I have been working on for the past 2 years.</Desc>

        <SkillsContainer>
          {skills.map((skill, index) => (
            <SkillCardBlock
              key={skill.title}
              skill={skill}
              index={index}
              tiltOptions={tiltOptions}
              useTilt={!isMobile}
            />
          ))}
        </SkillsContainer>
      </Wrapper>
    </Container>
  );
};

export default Skills;
