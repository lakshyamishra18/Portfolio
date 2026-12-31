import { FactCard } from './FactCard.jsx';
import { SectionHeading } from '../../components/SectionHeading.jsx';
import { ABOUT_FACTS } from './aboutFacts.js';

export const About = () => {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div>
            <SectionHeading id="about-title" text="Curious by nature, deliberate in craft." />
            <div className="about-copy-wrap">
              <span className="about-story-spine" aria-hidden="true">
                <span className="about-story-spine-fill" />
              </span>
              <div className="about-copy">
                <p>
                  I’m from Delhi, where I studied physics, chemistry and maths in school. I was
                  curious about computers and AI long before college. Now I’m in my first year of
                  B.Tech CSE (AI) at CBSOT, GLA University in Greater Noida.
                </p>
                <p>
                  I like understanding why a solution works. In Java, that might mean tracing a
                  recursive call. In React, it might mean following a change in state all the way
                  to what you see on screen. I practise on LeetCode and I’ve started exploring
                  open source.
                </p>
                <p>
                  I’m still figuring out where I want to specialise. Data science interests me
                  because it brings maths and programming together. Away from the keyboard, I
                  enjoy chess, psychology, philosophy and astrophysics.
                </p>
              </div>
            </div>
          </div>

          <dl className="student-facts">
            {ABOUT_FACTS.map((fact) => (
              <FactCard key={fact.key} fact={fact} />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
