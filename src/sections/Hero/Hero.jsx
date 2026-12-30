import { HeroTitle } from './HeroTitle.jsx';
import { RoleTicker } from './RoleTicker.jsx';
import { Portrait } from './Portrait.jsx';

export function Hero({ theme, heroCopyRef, heroParallaxRef }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-main">
        <div ref={heroCopyRef} className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            <span className="cipher-text">First-year B.Tech CSE (AI) · GLA University</span>
          </p>

          <HeroTitle />
          <RoleTicker />

          <p className="hero-description">
            I’m a first-year Computer Science &amp; AI student who enjoys understanding how things
            work beneath the surface—and turning ideas into clean, thoughtful web experiences. This
            is where I share what I build, what I’m learning, and where I’m headed next.
          </p>

          <div className="hero-actions">
            <a
              className="button button-primary animated-btn"
              href="#projects"
              data-cursor-label="Work"
            >
              <span className="btn-text">Explore my work</span>
              <span className="arrow-right" aria-hidden="true" />
            </a>
            <a
              className="button button-secondary animated-btn"
              href="#connect"
              data-cursor-label="Chat"
            >
              <span className="btn-text">Let’s connect</span>
              <span className="arrow-right" aria-hidden="true" />
            </a>
          </div>
        </div>

        <Portrait theme={theme} heroParallaxRef={heroParallaxRef} />
      </div>

      <div className="container hero-note">
        <p>LEARNING, ONE EXPERIMENT AT A TIME</p>
        <a href="#about" className="scroll-explore-link" data-cursor-label="Down">
          SCROLL TO EXPLORE{' '}
          <span className="scroll-arrow-glyph" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}
