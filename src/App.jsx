import { Suspense, lazy, useEffect, useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import { MotionConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import { darkTheme } from "./utils/Themes";
import Navbar from "./components/Navbar";
import CustomPointer from "./components/custom/CustomPointer";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import AppLoader from "./components/common/AppLoader";
import FloatingChat from "./components/chat/FloatingChat";
import AmbientAudio from "./components/common/AmbientAudio";
import ScrollToTop from "./components/common/ScrollToTop";

const StarCanvas = lazy(() => import("./components/canvas/StarsBackground"));

const Body = styled.main`
  background-color: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  width: 100%;
  overflow-x: hidden;
  overflow-x: clip;
  position: relative;
`;

const Wrapper = styled.div`
  padding-bottom: 100px;
  background: linear-gradient(
      38.73deg,
      rgba(204, 0, 187, 0.15) 0%,
      rgba(201, 32, 184, 0) 50%
    ),
    linear-gradient(
      141.27deg,
      rgba(0, 70, 209, 0) 50%,
      rgba(0, 70, 209, 0.15) 100%
    );
  width: 100%;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 30% 98%, 0 100%);
`;

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider theme={darkTheme}>
        <BrowserRouter>
          {loading ? (
            <AppLoader
              title="Roshan Reji"
              subtitle="Wanna know more about Roshan"
              minDurationMs={450}
              onDone={() => setLoading(false)}
            />
          ) : null}

          <CustomPointer />
          <Navbar />
          <AmbientAudio />
          <ScrollToTop />
          <FloatingChat />

          <Body>
            <Suspense fallback={null}>
              <StarCanvas />
            </Suspense>
            <div>
              <Hero />
              <Wrapper>
                <Skills />
                <Experience />
              </Wrapper>
              <Projects />
              <Wrapper>
                <Education />
                <Contact />
              </Wrapper>
              <Footer />
            </div>
          </Body>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
