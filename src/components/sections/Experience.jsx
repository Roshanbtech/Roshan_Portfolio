import React from "react";
import { VerticalTimeline } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";

import { experiences } from "../../data/constants";
import ExperienceCard from "../cards/ExperienceCard";
import StarCanvas from "../canvas/StarsBackground";

const glowPulse = keyframes`
  0%, 100% { text-shadow: 0 0 20px rgba(139, 69, 255, 0.8), 0 0 40px rgba(139, 69, 255, 0.6); }
  50% { text-shadow: 0 0 30px rgba(139, 69, 255, 1), 0 0 60px rgba(139, 69, 255, 0.8); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
`;

const Container = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 80px 30px;
  min-height: 100vh;
  overflow: hidden;

  @media (max-width: 960px) {
    padding: 66px 16px;
  }
`;

const SectionStars = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;

  & > div {
    width: 100% !important;
    height: 100% !important;
  }

  canvas {
    width: 100% !important;
    height: 100% !important;
    display: block;
  }
`;

const BackgroundElements = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;

  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    background: linear-gradient(45deg, ${({ theme }) => theme.primary}30, transparent);
    animation: ${float} 8s ease-in-out infinite;
  }

  &::before {
    width: 300px;
    height: 300px;
    top: 10%;
    left: 5%;
  }

  &::after {
    width: 200px;
    height: 200px;
    bottom: 15%;
    right: 8%;
    animation-delay: -4s;
  }
`;

const Wrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 1100px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const Title = styled.h2`
  font-weight: 800;
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  text-align: center;
  line-height: 1.2;
  margin-top: 20px;
  margin-bottom: 8px;
  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const Desc = styled.div`
  font-size: clamp(1rem, 2vw, 1.25rem);
  text-align: center;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_primary}CC;
  max-width: 700px;
  margin-bottom: 40px;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const TimelineContainer = styled.div`
  width: 100%;
  position: relative;
  animation: ${fadeInUp} 0.8s ease-out 0.4s both;

  .vertical-timeline::before {
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.primary},
      ${({ theme }) => theme.primary}80
    );
    width: 3px;
  }

  .vertical-timeline-element-content {
    background: ${({ theme }) => theme.card}DD;
    backdrop-filter: blur(10px);
    border: 1px solid ${({ theme }) => theme.primary}30;
    border-radius: 16px;
  }

  .vertical-timeline-element-icon {
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.primary},
      ${({ theme }) => theme.primary}CC
    );
    border: 3px solid ${({ theme }) => theme.primary};
    animation: ${glowPulse} 3s ease-in-out infinite;
  }

  .vertical-timeline-element-date {
    font-weight: 600;
    color: ${({ theme }) => theme.primary};
  }
`;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Experience = () => {
  return (
    <Container id="Experience">
      <SectionStars>
        <StarCanvas />
      </SectionStars>

      <BackgroundElements />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        style={{ width: "100%", display: "flex", justifyContent: "center" }}
      >
        <Wrapper>
          <motion.div variants={itemVariants}>
            <Title>Experience</Title>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Desc>
              From prototypes to production, I'm engineering my way into the tech world by doing,
              iterating, and pushing limits.
            </Desc>
          </motion.div>

          <motion.div variants={itemVariants}>
            <TimelineContainer>
              <VerticalTimeline>
                {experiences.map((experience, index) => (
                  <ExperienceCard key={`experience-${index}`} experience={experience} />
                ))}
              </VerticalTimeline>
            </TimelineContainer>
          </motion.div>
        </Wrapper>
      </motion.div>
    </Container>
  );
};

export default Experience;
