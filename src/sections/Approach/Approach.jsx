import { CarouselControls } from '../../components/CarouselControls.jsx';
import { motion } from 'motion/react';
import { SectionHeading } from '../../components/SectionHeading.jsx';
import { LEARNING_STEPS } from './learningSteps.js';
import { useCarousel } from '../../hooks/useCarousel.js';
import { handleCardPointerMove } from '../../utils/cardSpotlight.js';

export const Approach = () => {
  const { containerRef, activeIndex, setActiveIndex, deckEvents, showCard } = useCarousel(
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
            A binary search is a good example of how I go from a question to a working solution.
          </p>
        </div>

        <div className="approach-pipeline-track" aria-hidden="true">
          <span className="approach-pipeline-fill" />
          {LEARNING_STEPS.map((step) => (
            <span key={step.key} className="approach-pipeline-node" />
          ))}
        </div>

        <CarouselControls
          items={LEARNING_STEPS}
          activeIndex={activeIndex}
          onSelect={showCard}
          hint="Swipe cards"
          label="Learning steps navigation"
          itemName="learning step"
        >
          <div ref={containerRef} className="learning-grid" {...deckEvents}>
            {LEARNING_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = activeIndex === index;
              return (
                <article
                  key={step.key}
                  className={`learning-step sheen-card ${isActive ? 'is-step-active' : ''}`}
                  onClick={() => window.innerWidth <= 1100 ? showCard(index) : setActiveIndex(index)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse' && window.innerWidth > 1100) setActiveIndex(index);
                  }}
                  onPointerMove={handleCardPointerMove}
                >
                  {isActive && (
                    <motion.span
                      layoutId="approach-active-indicator"
                      className="approach-active-indicator"
                      transition={{ type: 'spring', stiffness: 350, damping: 35 }}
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
        </CarouselControls>
      </div>
    </section>
  );
};
