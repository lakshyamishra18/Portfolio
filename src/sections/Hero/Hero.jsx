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
            <span className="cipher-text">CBSOT · GLA University, Greater Noida</span>
          </p>

          <HeroTitle />
          <RoleTicker />

          <p className="hero-description">
            I’m a first-year Computer Science and AI student. I love solving maths problems
            and building websites. The part I enjoy most is taking a problem that looks
            complicated and finding a simple way to solve it.
          </p>

          <div className="hero-actions">
            <span className="magnetic-hit">
              <a
                className="button button-primary animated-btn magnetic-action"
                href="#projects"
                data-cursor-label="Work"
              >
                <span className="magnetic-content">
                  <span className="btn-text">Explore my work</span>
                </span>
              </a>
            </span>
            <span className="magnetic-hit">
              <a
                className="button button-secondary animated-btn magnetic-action"
                href="#connect"
                data-cursor-label="Chat"
              >
                <span className="magnetic-content">
                  <span className="btn-text">Let’s connect</span>
                </span>
              </a>
            </span>
          </div>
        </div>

        <Portrait theme={theme} heroParallaxRef={heroParallaxRef} />
      </div>

      <div className="container hero-note">
        <p>FROM DELHI, INDIA</p>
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
