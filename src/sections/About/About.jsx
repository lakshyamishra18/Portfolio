import { FactCard } from './FactCard.jsx';
import { SectionHeading } from '../../components/SectionHeading.jsx';
import { ABOUT_FACTS } from './aboutFacts.js';

export const About = () => {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div>
            <SectionHeading id="about-title" text="A little about me." />
            <div className="about-copy-wrap">
              <span className="about-story-spine" aria-hidden="true">
                <span className="about-story-spine-fill" />
              </span>
              <div className="about-copy">
                <p>
                  I’m from Delhi, where I studied physics, chemistry and maths in school.
                  Even before college, I was curious about computers and AI. How could a
                  computer learn from examples? That’s one of the questions that drew me
                  to computer science.
                </p>
                <p>
                  I’m still figuring out what I’d like to specialise in. Data science
                  interests me because it brings maths and programming together. I’d love
                  to learn how to spot a pattern in data and tell whether it’s meaningful
                  or just a coincidence.
                </p>
                <p>
                  I enjoy a good game of chess. I’m also curious about how we think and
                  make decisions, which is what draws me to psychology and philosophy.
                  Astrophysics is another interest of mine. I love how much we can learn
                  about the universe from the light that reaches us.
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
