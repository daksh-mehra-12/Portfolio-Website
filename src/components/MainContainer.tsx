import { PropsWithChildren, useEffect, useRef, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Footer from "./Footer";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Projects from "./Projects";
import SkillsMarquee from "./SkillsMarquee";
import TechStack from "./TechStack";
import Education from "./Education";
import GlobalBackground from "./GlobalBackground";
import setSplitText from "./utils/splitText";
import { isInteractiveElement, playMouseClickSound } from "../utils/clickSound";
import { LanguageProvider } from "../context/LanguageContext";
import { useScrollRevealSections } from "../utils/scrollReveal";

const MainContainerInner = ({ children }: PropsWithChildren) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const soundEnabledRef = useRef<boolean>(true);

  useScrollRevealSections();

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const onResize = () => {
      setSplitText();
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Global Mouse Clicking Sound Effect
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const interactive = isInteractiveElement(e.target);
      playMouseClickSound(interactive, soundEnabledRef.current);
    };

    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
      capture: true,
    });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, {
        capture: true,
      });
    };
  }, []);

  return (
    <div className="container-main">
      <GlobalBackground />
      <Cursor />
      <Navbar
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
      />
      <SocialIcons />
      <div id="smooth-wrapper" style={{ position: "relative", zIndex: 2 }}>
        <div id="smooth-content">
          <div className="container-main">
            <Landing>
              <div className="main-avatar-stage" data-testid="main-avatar-stage">
                {children}
              </div>
            </Landing>
            <About />
            <WhatIDo />
            <Career />
            <Projects />
            <SkillsMarquee variant="section" />
            <TechStack />
            <Education />
            <Contact />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

const MainContainer = ({ children }: PropsWithChildren) => {
  return (
    <LanguageProvider>
      <MainContainerInner>{children}</MainContainerInner>
    </LanguageProvider>
  );
};

export default MainContainer;
