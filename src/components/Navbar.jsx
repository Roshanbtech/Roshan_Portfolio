import { useEffect, useMemo, useState } from "react";
import { Link as LinkR } from "react-router-dom";
import styled, { keyframes, useTheme } from "styled-components";
import { motion, useScroll, useSpring } from "framer-motion";
import logoImage from "../images/galaxy.png";
import githubIcon from "../images/github.png";
import { Bio } from "../data/constants";
import { MenuRounded, Close } from "@mui/icons-material";

const glowPulse = keyframes`
  0%, 100% { text-shadow: 0 0 20px rgba(139, 69, 255, 0.8), 0 0 40px rgba(139, 69, 255, 0.6); }
  50% { text-shadow: 0 0 30px rgba(139, 69, 255, 1), 0 0 60px rgba(139, 69, 255, 0.8); }
`;

const rotateOnce = keyframes`
  from { transform: rotate(0deg) scale(1); }
  to { transform: rotate(360deg) scale(1.08); }
`;

const slideDown = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

const slideUp = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(100%); }
`;

const Nav = styled.nav`
  background: rgba(17, 25, 40, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(139, 69, 255, 0.2);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(139, 69, 255, 0.05),
      rgba(255, 0, 110, 0.03),
      rgba(139, 69, 255, 0.02)
    );
    opacity: 0.8;
  }

  & > * {
    position: relative;
    z-index: 2;
  }
`;

const NavbarContainer = styled.div`
  width: 100%;
  max-width: 1100px;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 960px) {
    padding: 0 16px;
  }
`;

const NavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease;

  img {
    height: 42px;
    max-width: 42px;
    object-fit: contain;
    transition: transform 0.3s ease, filter 0.3s ease;
    filter: drop-shadow(0 4px 8px rgba(139, 69, 255, 0.3));
  }

  span {
    margin-left: 12px;
    font-family: "Space Grotesk", "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    transition: all 0.3s ease;
  }

  &:hover {
    transform: translateY(-2px);

    img {
      animation: ${rotateOnce} 700ms ease-out 1;
      filter: drop-shadow(0 6px 12px rgba(139, 69, 255, 0.5));
    }

    span {
      animation: ${glowPulse} 1.5s ease-in-out infinite;
    }
  }

  @media (max-width: 768px) {
    img { height: 36px; }
    span { font-size: 1.3rem; margin-left: 10px; }
  }
`;

const NavItems = styled.ul`
  display: flex;
  align-items: center;
  gap: 32px;
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  color: ${({ theme }) => theme.text_primary}CC;
  font-weight: 500;
  font-size: 16px;
  cursor: pointer;
  text-decoration: none;
  position: relative;
  padding: 8px 0;
  transition: transform 0.25s ease, color 0.25s ease;

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(135deg, ${({ theme }) => theme.primary}, #ff006e);
    transition: width 0.35s ease;
    border-radius: 1px;
  }

  &:hover {
    color: ${({ theme }) => theme.text_primary};
    transform: translateY(-2px);

    &::after { width: 100%; }
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const GithubButton = styled.a`
  font-family: "Space Grotesk", sans-serif;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 140px;
  padding: 12px 24px;
  border-radius: 50px;
  border: 2px solid transparent;
  font-weight: 600;
  font-size: 14px;
  color: white;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;

  background: linear-gradient(135deg, #8b45ff 0%, #ff006e 50%, #8b45ff 100%);
  background-size: 200% 200%;

  box-shadow: 0 4px 16px rgba(139, 69, 255, 0.3), 0 2px 8px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(139, 69, 255, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3);
    filter: brightness(1.05);
  }

  img {
    width: 20px;
    height: 20px;
    filter: brightness(1.2);
  }
`;

const MobileIcon = styled.button`
  display: none;
  background: rgba(139, 69, 255, 0.1);
  border: 1px solid rgba(139, 69, 255, 0.3);
  padding: 10px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.25s ease;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(139, 69, 255, 0.2);
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(139, 69, 255, 0.3);
  }

  @media (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.text_primary};
  }
`;

const MobileMenuOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  z-index: 999;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  transition: opacity 0.25s ease;
`;

const MobileMenu = styled.div`
  position: fixed;
  top: 80px;
  right: 0;
  width: 280px;
  max-width: 90vw;
  background: rgba(17, 25, 40, 0.95);
  backdrop-filter: blur(20px);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 20px 0 0 20px;
  border: 1px solid rgba(139, 69, 255, 0.2);
  box-shadow: 0 16px 40px rgba(139, 69, 255, 0.15), 0 8px 24px rgba(0, 0, 0, 0.3);
  z-index: 1000;

  transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
  animation: ${({ $open }) => ($open ? slideDown : slideUp)} 0.25s ease;
  transition: transform 0.25s ease;
`;

const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;

  h3 {
    font-family: "Space Grotesk", sans-serif;
    color: ${({ theme }) => theme.text_primary};
    margin: 0;
    font-size: 1.2rem;
    font-weight: 700;
    background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const CloseButton = styled.button`
  background: rgba(139, 69, 255, 0.1);
  border: 1px solid rgba(139, 69, 255, 0.3);
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.25s ease;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(139, 69, 255, 0.2);
    border-color: ${({ theme }) => theme.primary};
    transform: scale(1.05);
  }
`;

const MobileNavLink = styled.a`
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  color: ${({ theme }) => theme.text_primary}DD;
  text-decoration: none;
  padding: 12px 0;
  border-bottom: 1px solid rgba(139, 69, 255, 0.15);
  transition: color 0.2s ease, padding-left 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
    padding-left: 8px;
  }
`;

const ScrollProgress = styled(motion.div)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2.5px;
  transform-origin: 0% 50%;
  background: linear-gradient(90deg, #8b45ff 0%, #ff006e 50%, #38bdf8 100%);
  box-shadow: 0 0 12px rgba(139, 69, 255, 0.65);
  pointer-events: none;
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const links = useMemo(
    () => [
      { id: "About", label: "About" },
      { id: "Skills", label: "Skills" },
      { id: "Experience", label: "Experience" },
      { id: "Projects", label: "Projects" },
      { id: "Education", label: "Education" },
      { id: "Contact", label: "Contact" },
    ],
    []
  );

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const scrollToId = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsOpen(false);
  };

  return (
    <>
      <Nav>
        <NavbarContainer>
          <NavLogo to="/">
            <img src={logoImage} alt="Galaxy Icon" loading="lazy" decoding="async" />
            <span>Roshan</span>
          </NavLogo>

          <MobileIcon onClick={() => setIsOpen(true)} aria-label="Open navigation menu" aria-expanded={isOpen}>
            <MenuRounded />
          </MobileIcon>

          <NavItems>
            {links.slice(0, 5).map((l) => (
              <li key={l.id}>
                <NavLink href={`#${l.id}`} onClick={scrollToId(l.id)}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </NavItems>

          <ButtonContainer>
            <GithubButton href={Bio.github} target="_blank" rel="noopener noreferrer">
              <img src={githubIcon} alt="GitHub Icon" loading="lazy" decoding="async" />
              Github
            </GithubButton>
          </ButtonContainer>
        </NavbarContainer>
        <ScrollProgress style={{ scaleX }} />
      </Nav>

      <MobileMenuOverlay $open={isOpen} onClick={() => setIsOpen(false)} />
      <MobileMenu $open={isOpen} aria-hidden={!isOpen}>
        <MobileMenuHeader>
          <h3>Navigation</h3>
          <CloseButton onClick={() => setIsOpen(false)} aria-label="Close navigation menu">
            <Close />
          </CloseButton>
        </MobileMenuHeader>

        {links.map((l) => (
          <MobileNavLink key={l.id} href={`#${l.id}`} onClick={scrollToId(l.id)}>
            {l.label}
          </MobileNavLink>
        ))}

        <GithubButton
          href={Bio.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: `linear-gradient(135deg, ${theme.primary} 0%, #FF006E 100%)`,
            marginTop: "12px",
            fontSize: "13px",
          }}
        >
          <img src={githubIcon} alt="GitHub Icon" loading="lazy" decoding="async" />
          Github Profile
        </GithubButton>
      </MobileMenu>
    </>
  );
};

export default Navbar;
