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
                  I’m Lakshya Mishra, a first-year B.Tech CSE (AI) student at GLA University,
                  Mathura. I’m focused on building a strong foundation across software engineering,
                  interface design, and modern web development.
                </p>
                <p>
                  Whether I’m designing a clean layout or working through a tricky algorithm, I care
                  about understanding the reasoning behind every decision—not just making something
                  work on the surface.
                </p>
                <p>
                  Every project is a chance to raise my own bar. Right now, I’m balancing daily
                  problem-solving in Java and Python with designing and shipping real websites from
                  scratch.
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
