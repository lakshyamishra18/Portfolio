import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from '../../components/SectionHeading';
import { LEARNING_STEPS } from '../../data/portfolioData';
import { useCarouselDeck } from '../../hooks/useCarouselDeck';
import { handleCardPointerMove } from '../../utils/cardSpotlight';
// Styles: ./ApproachSection.css (loaded in <head> via src/styles/app.css)

export const ApproachSection: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const learningDeckRef = useRef<HTMLDivElement>(null);
  const { handleDeckScroll, scrollDeckToCard } = useCarouselDeck();

  return (
    <section id="approach" className="section approach" aria-labelledby="approach-title">
      <div className="container">
        <div className="section-intro">
          <div>
            <SectionHeading id="approach-title" text="How I learn." />
          </div>
          <p className="section-note">
            First-principles curiosity, hands-on experimentation, and honest self-review guide
            every problem I solve and every interface I ship.
          </p>
        </div>

        <div className="approach-pipeline-track" aria-hidden="true">
          <span className="approach-pipeline-fill" />
          <span className="approach-pipeline-node" />
          <span className="approach-pipeline-node" />
          <span className="approach-pipeline-node" />
        </div>

        <div
          ref={learningDeckRef}
          className="learning-grid"
          onScroll={() =>
            handleDeckScroll(learningDeckRef.current, LEARNING_STEPS.length, setActiveStepIdx)
          }
        >
          {LEARNING_STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            const isActive = activeStepIdx === idx;
            return (
              <article
                key={step.key}
                className={`learning-step sheen-card ${isActive ? 'is-step-active' : ''}`}
                onClick={() => setActiveStepIdx(idx)}
                onMouseEnter={() => setActiveStepIdx(idx)}
                onMouseMove={handleCardPointerMove}
              >
                {isActive && (
                  <motion.span
                    layoutId="approach-active-indicator"
                    className="approach-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <div className="learning-icon" aria-hidden="true">
                  <StepIcon />
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <div className="learning-step-takeaway">
                  <span>{step.note}</span>
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="mobile-deck-controls mobile-only"
          aria-label="Learning steps navigation"
        >
          <span className="mobile-deck-hint">Swipe cards</span>
          <div className="mobile-deck-dots" role="tablist" aria-label="Select learning step">
            {LEARNING_STEPS.map((step, idx) => (
              <button
                key={step.key}
                type="button"
                role="tab"
                aria-selected={activeStepIdx === idx}
                aria-label={`View step ${idx + 1}: ${step.title}`}
                className={`mobile-deck-dot ${activeStepIdx === idx ? 'is-active' : ''}`}
                onClick={() =>
                  scrollDeckToCard(learningDeckRef.current, idx, setActiveStepIdx)
                }
              />
            ))}
          </div>
          <span className="mobile-deck-counter">
            0{activeStepIdx + 1} / 0{LEARNING_STEPS.length}
          </span>
        </div>
      </div>
    </section>
  );
};
