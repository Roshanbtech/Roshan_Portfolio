import { useState, useMemo } from "react";
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../../data/constants";
import Meteors from "../canvas/Meteors";
import { InteractiveGridPattern } from "../canvas/Grid";
import ProjectCard from "../cards/ProjectCard";

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-8px) rotate(180deg); }
`;

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-top: 30px;
  padding: 72px 24px;
  position: relative;
  z-index: 1;
  align-items: center;
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;

  @media (max-width: 960px) {
    padding: 56px 16px;
    margin-top: 20px;
  }

  @media (max-width: 480px) {
    padding: 40px 12px;
  }

  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    background: linear-gradient(45deg, ${({ theme }) => theme.primary}30, transparent);
    animation: ${float} 8s ease-in-out infinite;
    pointer-events: none;
  }

  &::before {
    width: 300px;
    height: 300px;
    top: 15%;
    right: 10%;
    animation-delay: 0s;
  }

  &::after {
    width: 200px;
    height: 200px;
    bottom: 20%;
    left: 15%;
    animation-delay: -4s;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1180px;
  gap: 12px;
  z-index: 2;
`;

const Title = styled.h2`
  font-family: "Space Grotesk", "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 800;
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  text-align: center;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin-top: 12px;
  margin-bottom: 8px;

  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  animation: ${fadeInUp} 0.7s ease-out;
`;

const Desc = styled.div`
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: clamp(0.95rem, 2vw, 1.2rem);
  text-align: center;
  font-weight: 400;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_primary}CC;
  max-width: 680px;
  margin-bottom: 24px;
  animation: ${fadeInUp} 0.7s ease-out 0.15s both;
`;

const ToggleButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  background: ${({ theme }) => theme.card}DD;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid ${({ theme }) => theme.primary}30;
  border-radius: 50px;
  font-family: "Space Grotesk", sans-serif;
  font-size: 14px;
  font-weight: 600;
  margin: 16px 0 36px 0;
  padding: 6px;
  gap: 4px;
  max-width: 100%;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.12),
    0 0 20px ${({ theme }) => theme.primary}15;

  @media (max-width: 640px) {
    font-size: 12px;
    margin: 12px 0 28px 0;
    padding: 5px;
    border-radius: 24px;
  }
`;

const ToggleButton = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 44px;
  cursor: pointer;
  transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  color: ${({ theme, $active }) => ($active ? "white" : theme.text_primary + "CC")};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
  user-select: none;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;

  background: ${({ theme, $active }) =>
    $active
      ? `linear-gradient(135deg, ${theme.primary} 0%, #FF006E 50%, ${theme.primary} 100%)`
      : "transparent"};

  box-shadow: ${({ theme, $active }) =>
    $active ? `0 8px 25px ${theme.primary}40, 0 4px 12px rgba(0, 0, 0, 0.15)` : "none"};

  &:hover {
    transform: translateY(-2px);
    color: ${({ theme, $active }) => ($active ? "white" : theme.text_primary)};
    ${({ $active }) => !$active && "background: rgba(139, 69, 255, 0.12);"}
  }

  @media (max-width: 640px) {
    padding: 9px 16px;
    font-size: 11px;
    border-radius: 18px;
  }
`;

const ProjectsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 24px;
  width: 100%;
  align-items: stretch;
  justify-items: center;

  @media (max-width: 640px) {
    gap: 18px;
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.text_secondary};
  font-family: "Inter", sans-serif;
  text-align: center;

  h3 {
    font-size: 18px;
    margin-bottom: 8px;
    color: ${({ theme }) => theme.text_primary};
  }

  p {
    font-size: 14px;
    opacity: 0.8;
  }
`;

const categories = [
  { key: "all", label: "All" },
  { key: "major", label: "Major" },
  { key: "mini", label: "Mini" },
];

const Projects = () => {
  const [toggle, setToggle] = useState("all");

  const filteredProjects = useMemo(() => {
    return toggle === "all" ? projects : projects.filter((project) => project.category === toggle);
  }, [toggle]);

  return (
    <Container id="Projects">
      <InteractiveGridPattern />
      <Meteors number={24} color="#8b45ff" angle={220} />

      <Wrapper>
        <Title>Projects</Title>

        <Desc>
          I have worked on a wide range of projects. From major full-stack applications to mini projects. Here are some of my projects.
        </Desc>

        <ToggleButtonGroup>
          {categories.map((category) => (
            <ToggleButton
              key={category.key}
              type="button"
              $active={toggle === category.key}
              onClick={() => setToggle(category.key)}
            >
              {category.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <ProjectsGrid
              key={toggle}
              initial={{ opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard key={`${project.id ?? project.title}-${index}`} project={project} />
              ))}
            </ProjectsGrid>
          ) : (
            <EmptyState key="empty">
              <h3>No Projects Found</h3>
              <p>No projects available in this category yet.</p>
            </EmptyState>
          )}
        </AnimatePresence>
      </Wrapper>
    </Container>
  );
};

export default Projects;
