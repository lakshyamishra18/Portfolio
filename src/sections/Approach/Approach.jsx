import { CarouselControls } from '../../components/CarouselControls.jsx';
import { motion } from 'motion/react';
import { SectionHeading } from '../../components/SectionHeading.jsx';
import { LEARNING_STEPS } from './learningSteps.js';
import { useCarousel } from '../../hooks/useCarousel.js';
import { handleCardPointerMove } from '../../utils/cardSpotlight.js';

export const Approach = () => {
  const { containerRef, activeIndex, setActiveIndex, handleScroll, showCard } = useCarousel(
    LEARNING_STEPS.length,
  );

  return (
    <section id="approach" className="section approach" aria-labelledby="approach-title">
      <div className="container">
        <div className="section-intro">
          <div>
            <SectionHeading id="approach-title" text="How I learn." />
          </div>
          <p className="section-note">
            First-principles curiosity, hands-on experimentation, and honest self-review guide every
            problem I solve and every interface I ship.
          </p>
        </div>

        <div className="approach-pipeline-track" aria-hidden="true">
          <span className="approach-pipeline-fill" />
          {LEARNING_STEPS.map((step) => (
            <span key={step.key} className="approach-pipeline-node" />
          ))}
        </div>

        <div ref={containerRef} className="learning-grid" onScroll={handleScroll}>
          {LEARNING_STEPS.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = activeIndex === index;
            return (
              <article
                key={step.key}
                className={`learning-step sheen-card ${isActive ? 'is-step-active' : ''}`}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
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

        <CarouselControls
          items={LEARNING_STEPS}
          activeIndex={activeIndex}
          onSelect={showCard}
          hint="Swipe cards"
          label="Learning steps navigation"
          itemName="learning step"
        />
      </div>
    </section>
  );
};
