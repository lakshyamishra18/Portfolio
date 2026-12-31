import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { BackgroundCanvas } from './components/background/BackgroundCanvas.jsx';
import { InteractiveCursor } from './components/InteractiveCursor.jsx';
import { ScrollRing, ScrollProgressBar } from './components/ScrollProgress.jsx';
import { SectionDivider } from './components/SectionDivider.jsx';
import { useMagneticButtons } from './hooks/useMagneticButtons.js';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import { useTheme } from './hooks/useTheme.js';
import { About } from './sections/About/About.jsx';
import { Approach } from './sections/Approach/Approach.jsx';
import { Connect } from './sections/Connect/Connect.jsx';
import { Footer } from './sections/Footer/Footer.jsx';
import { Header } from './sections/Header/Header.jsx';
import { Hero } from './sections/Hero/Hero.jsx';
import { Projects } from './sections/Projects/Projects.jsx';
import { Roadmap } from './sections/Roadmap/Roadmap.jsx';
import { Skills } from './sections/Skills/Skills.jsx';

export default function App() {
  useMagneticButtons();
  const reduceMotion = useReducedMotion();
  const { theme, themeSwitching, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const { headerRef, navRef, heroCopyRef, heroParallaxRef, progressBarRef, ringRefs } =
    useScrollEffects();
  const nameInputRef = useRef(null);

  const focusTimer = useRef(null);
  useEffect(() => () => clearTimeout(focusTimer.current), []);

  const focusContactForm = useCallback(() => {
    const form = document.getElementById('contact-form');
    form?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'center' });
    clearTimeout(focusTimer.current);
    focusTimer.current = window.setTimeout(
      () => nameInputRef.current?.focus({ preventScroll: true }),
      reduceMotion ? 0 : 380,
    );
  }, [reduceMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="app-shell">
        <BackgroundCanvas theme={theme} />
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
          onToggleTheme={toggleTheme}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />

        <SectionDivider />

        <main id="main">
          <Hero theme={theme} heroCopyRef={heroCopyRef} heroParallaxRef={heroParallaxRef} />
          <SectionDivider />

          <About />
          <SectionDivider />

          <Approach />
          <SectionDivider />

          <Skills />
          <SectionDivider />

          <Roadmap />
          <SectionDivider />

          <Projects />
          <SectionDivider />

          <Connect nameInputRef={nameInputRef} />
        </main>

        <SectionDivider />

        <Footer theme={theme} onToggleTheme={toggleTheme} onFocusContactForm={focusContactForm} />

        <ScrollRing {...ringRefs} hidden={menuOpen} />
      </div>
    </MotionConfig>
  );
}
