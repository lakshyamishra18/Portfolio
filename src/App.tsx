import React, { useCallback, useRef, useState } from 'react';
import { AmbientMotionCanvas } from './components/AmbientMotionCanvas';
import { InteractiveCursor } from './components/InteractiveCursor';
import { FloatingScrollRing, ScrollProgressBar } from './components/ScrollProgressUI';
import { SectionDivider } from './components/SectionDivider';
import { useScrollChoreography } from './hooks/useScrollChoreography';
import { useThemeTransition } from './hooks/useThemeTransition';
import { AboutSection } from './sections/About/AboutSection';
import { ApproachSection } from './sections/Approach/ApproachSection';
import { ConnectSection } from './sections/Connect/ConnectSection';
import { FooterSection } from './sections/Footer/FooterSection';
import { Header } from './sections/Header/Header';
import { HeroSection } from './sections/Hero/HeroSection';
import { ProjectsSection } from './sections/Projects/ProjectsSection';
import { RoadmapSection } from './sections/Roadmap/RoadmapSection';
import { SkillsSection } from './sections/Skills/SkillsSection';

export default function App() {
  const { theme, themeSwitching, toggleThemeOpposite } = useThemeTransition();
  const [menuOpen, setMenuOpen] = useState(false);

  // Shared DOM refs for zero-re-render scroll choreography & direct focus
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const ringCircleRef = useRef<SVGCircleElement>(null);
  const ringPctRef = useRef<HTMLSpanElement>(null);
  const ringBtnRef = useRef<HTMLButtonElement>(null);
  const isRingScrolledRef = useRef(false);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const heroParallaxRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useScrollChoreography({
    headerRef,
    navRef,
    progressBarRef,
    ringCircleRef,
    ringPctRef,
    ringBtnRef,
    isRingScrolledRef,
    heroCopyRef,
    heroParallaxRef,
  });

  const focusContactForm = useCallback(() => {
    const el = document.getElementById('contact-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 380);
  }, []);

  return (
    <div id="top" className="app-shell">
      <AmbientMotionCanvas theme={theme} />
      <InteractiveCursor />
      <ScrollProgressBar progressBarRef={progressBarRef} />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        headerRef={headerRef}
        navRef={navRef}
        theme={theme}
        themeSwitching={themeSwitching}
        onToggleTheme={toggleThemeOpposite}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <SectionDivider />

      <main id="main">
        <HeroSection
          theme={theme}
          heroCopyRef={heroCopyRef}
          heroParallaxRef={heroParallaxRef}
        />
        <SectionDivider />

        <AboutSection />
        <SectionDivider />

        <ApproachSection />
        <SectionDivider />

        <SkillsSection />
        <SectionDivider />

        <RoadmapSection />
        <SectionDivider />

        <ProjectsSection />
        <SectionDivider />

        <ConnectSection nameInputRef={nameInputRef} />
      </main>

      <SectionDivider />

      <FooterSection
        theme={theme}
        onToggleTheme={toggleThemeOpposite}
        onFocusContactForm={focusContactForm}
      />

      <FloatingScrollRing
        ringBtnRef={ringBtnRef}
        ringCircleRef={ringCircleRef}
        ringPctRef={ringPctRef}
        isRingScrolledRef={isRingScrolledRef}
        hidden={menuOpen}
      />
    </div>
  );
}
