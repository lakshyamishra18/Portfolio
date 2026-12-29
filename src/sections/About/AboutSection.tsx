import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeading } from '../../components/SectionHeading';
import { ABOUT_FACTS } from '../../data/portfolioData';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight';
// Styles: ./AboutSection.css (loaded in <head> via src/styles/app.css)

export const AboutSection: React.FC = () => {
  const [flippedFacts, setFlippedFacts] = useState<Record<string, boolean>>({});

  const toggleFactCard = (key: string) => {
    setFlippedFacts((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div>
            <SectionHeading
              id="about-title"
              text="Curious by nature, deliberate in craft."
            />
            <div className="about-copy-wrap">
              <span className="about-story-spine" aria-hidden="true">
                <span className="about-story-spine-fill" />
              </span>
              <div className="about-copy">
                <p>
                  I’m Lakshya Mishra, a first-year B.Tech CSE (AI) student at GLA University,
                  Mathura. I’m focused on building a strong foundation across software
                  engineering, interface design, and modern web development.
                </p>
                <p>
                  Whether I’m designing a clean layout or working through a tricky algorithm, I
                  care about understanding the reasoning behind every decision—not just making
                  something work on the surface.
                </p>
                <p>
                  Every project is a chance to raise my own bar. Right now, I’m balancing daily
                  problem-solving in Java and Python with designing and shipping real websites
                  from scratch.
                </p>
              </div>
            </div>
          </div>

          <dl className="student-facts">
            {ABOUT_FACTS.map((fact) => {
              const IconComp = fact.icon;
              const isFlipped = Boolean(flippedFacts[fact.key]);
              return (
                <div
                  key={fact.key}
                  className={`sheen-card interactive-bento-tile ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  data-cursor-label={isFlipped ? undefined : 'Peek'}
                  data-cursor-pushed={isFlipped ? 'true' : undefined}
                  onClick={() => toggleFactCard(fact.key)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFactCard(fact.key);
                    }
                  }}
                  onMouseMove={handleCardPointerMove}
                  onMouseLeave={() => {
                    if (
                      isFlipped &&
                      window.matchMedia('(hover: hover) and (pointer: fine)').matches
                    ) {
                      setFlippedFacts((prev) => ({ ...prev, [fact.key]: false }));
                    }
                  }}
                >
                  <div className="card-inner">
                    <span className="fact-tile-top">
                      <dt>{fact.label}</dt>
                      <span className="fact-tile-icon" aria-hidden="true">
                        <IconComp size={16} />
                      </span>
                    </span>
                    <div className="fact-value-swap">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {!isFlipped ? (
                          <motion.dd
                            key="front"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.18, ease: EASE_OUT }}
                          >
                            {fact.value}
                          </motion.dd>
                        ) : (
                          <motion.dd
                            key="back"
                            className="fact-detail-note"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.18, ease: EASE_OUT }}
                          >
                            {fact.detail}
                          </motion.dd>
                        )}
                      </AnimatePresence>
                    </div>
                    <span className="fact-tap-hint" aria-hidden="true">
                      {isFlipped ? 'Tap to reset' : 'Tap to peek →'}
                    </span>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
};
