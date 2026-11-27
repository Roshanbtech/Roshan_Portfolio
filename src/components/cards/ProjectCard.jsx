/* eslint-disable react/prop-types */
import styled, { keyframes } from "styled-components";

const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 4px rgba(167, 112, 239, 0.35); }
  50% { box-shadow: 0 0 8px rgba(167, 112, 239, 0.6); }
`;

const Card = styled.div`
  width: 100%;
  max-width: 360px;
  min-height: 460px;
  height: 100%;
  background: ${({ theme }) => theme.card};
  cursor: pointer;
  border-radius: 12px;
  box-shadow: 0 0 12px 4px rgba(0, 0, 0, 0.4);
  overflow: hidden;
  padding: 22px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: 13px;
    padding: 1px;
    background: linear-gradient(135deg, #a770ef 0%, #fd6e6a 50%, #a770ef 100%);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s ease;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow:
      0 0 40px 4px rgba(0, 0, 0, 0.55),
      0 0 18px rgba(167, 112, 239, 0.28);
    filter: brightness(1.06);
  }

  &:hover::before {
    opacity: 1;
  }

  @media (max-width: 640px) {
    max-width: 100%;
    min-height: 420px;
    padding: 18px 16px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 180px;
  background-color: ${({ theme }) => theme.white};
  border-radius: 10px;
  box-shadow: 0 0 16px 2px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: transform 0.3s ease-in-out;
  object-fit: cover;

  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    height: 150px;
  }
`;

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const StackBadge = styled.span`
  display: inline-flex;
  align-items: center;
  font-size: 10px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 10px;
  background: linear-gradient(120deg, #a770ef 0%, #fd6e6a 100%);
  color: #fff;
  letter-spacing: 0.02em;
  white-space: nowrap;
  flex-shrink: 0;
  animation: ${glowPulse} 3s infinite;

  @media (max-width: 768px) {
    font-size: 9px;
    padding: 2px 6px;
  }
`;

const Tags = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
  max-height: 60px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 3px;
  }
  &::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.text_primary + "10"};
    border-radius: 2px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.primary};
    border-radius: 2px;
  }
`;

const Tag = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme }) => theme.primary};
  background-color: ${({ theme }) => theme.primary + "15"};
  padding: 2px 8px;
  border-radius: 10px;
  white-space: nowrap;
`;

const Details = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0px;
  padding: 0px 2px;
  flex: 1;
  overflow: hidden;
`;

const ProjectTitle = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
  line-height: 1.3;
`;

const Date = styled.div`
  font-size: 12px;
  margin-left: 2px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary + "80"};
  margin-top: 4px;

  @media (max-width: 768px) {
    font-size: 10px;
  }
`;

const Description = styled.div`
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary + "99"};
  overflow-y: auto;
  margin-top: 8px;
  display: -webkit-box;
  text-overflow: ellipsis;
  font-size: 14px;
  line-height: 1.4;
  flex: 1;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.text_primary + "10"};
    border-radius: 2px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.primary};
    border-radius: 2px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.primary + "CC"};
  }
`;

const Members = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 0px;
  gap: 12px;
`;

const Avatar = styled.img`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  margin-left: -10px;
  background-color: ${({ theme }) => theme.white};
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  border: 3px solid ${({ theme }) => theme.card};
  object-fit: cover;

  &:first-child {
    margin-left: 0px;
  }
`;

const Button = styled.a`
  display: none;
  width: 100%;
  padding: 10px;
  background-color: ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.white};
  font-size: 14px;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.35s ease-in-out;
  text-decoration: none;
  text-align: center;

  ${Card}:hover &,
  ${Card}:focus-within & {
    display: block;
  }

  @media (hover: none), (max-width: 768px) {
    display: block;
  }
`;

const ProjectCard = ({ project }) => {
  const handleImageClick = () => {
    if (project.webapp) window.open(project.webapp, "_blank");
  };

  return (
    <Card>
      <Image src={project.image} alt={project.title} onClick={handleImageClick} loading="lazy" decoding="async" />
      <Tags>
        {project.tags?.map((tag, index) => (
          <Tag key={index}>{tag}</Tag>
        ))}
      </Tags>
      <Details>
        <TitleContainer>
          <ProjectTitle>{project.title}</ProjectTitle>
          {project.stack ? <StackBadge>{project.stack}</StackBadge> : null}
        </TitleContainer>
        <Date>{project.date}</Date>
        <Description>{project.description}</Description>
        {project.member ? (
          <Members>
            {project.member.map((member, index) => (
              <Avatar key={index} src={member.img} alt={member.name || "member"} loading="lazy" decoding="async" />
            ))}
          </Members>
        ) : null}
      </Details>
      {project.github ? (
        <Button href={project.github} target="_blank" rel="noopener noreferrer">
          View Code
        </Button>
      ) : null}
    </Card>
  );
};

export default ProjectCard;
