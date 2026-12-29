import React, { useRef, useState } from 'react';
import { SectionHeading } from '../../components/SectionHeading';
import { ROADMAP_ITEMS } from '../../data/portfolioData';
import { useCarouselDeck } from '../../hooks/useCarouselDeck';
import { handleCardPointerMove } from '../../utils/cardSpotlight';
// Styles: ./RoadmapSection.css (loaded in <head> via src/styles/app.css)

export const RoadmapSection: React.FC = () => {
  const [roadmapActiveIdx, setRoadmapActiveIdx] = useState(0);
  const roadmapDeckRef = useRef<HTMLDivElement>(null);
  const { handleDeckScroll, scrollDeckToCard } = useCarouselDeck();

  return (
    <section id="roadmap" className="section roadmap" aria-labelledby="roadmap-title">
      <div className="container">
        <div className="section-intro">
          <div>
            <SectionHeading id="roadmap-title" text="Currently exploring." />
          </div>
          <p className="section-note">
            A live snapshot of the algorithms, interface craft, and CSE (AI) tracks where I’m
            focusing my energy right now.
          </p>
        </div>

        <div
          ref={roadmapDeckRef}
          className="roadmap-grid"
          onScroll={() =>
            handleDeckScroll(
              roadmapDeckRef.current,
              ROADMAP_ITEMS.length,
              setRoadmapActiveIdx
            )
          }
        >
          {ROADMAP_ITEMS.map((item, idx) => {
            const IconComp = item.icon;
            const isDeckActive = roadmapActiveIdx === idx;
            return (
              <article
                key={item.key}
                className={`roadmap-card sheen-card ${
                  isDeckActive ? 'is-mobile-deck-active' : ''
                }`}
                onClick={() => setRoadmapActiveIdx(idx)}
                onMouseMove={handleCardPointerMove}
              >
                <div className="card-inner">
                  <div className="roadmap-card-top">
                    <span className="roadmap-icon" aria-hidden="true">
                      <IconComp size={18} />
                    </span>
                    <span className="roadmap-status-text">{item.status}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="roadmap-focus-tag">{item.focus}</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mobile-deck-controls mobile-only" aria-label="Roadmap navigation">
          <span className="mobile-deck-hint">Swipe tracks</span>
          <div className="mobile-deck-dots" role="tablist" aria-label="Select roadmap track">
            {ROADMAP_ITEMS.map((item, idx) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={roadmapActiveIdx === idx}
                aria-label={`View track ${idx + 1}: ${item.title}`}
                className={`mobile-deck-dot ${roadmapActiveIdx === idx ? 'is-active' : ''}`}
                onClick={() =>
                  scrollDeckToCard(roadmapDeckRef.current, idx, setRoadmapActiveIdx)
                }
              />
            ))}
          </div>
          <span className="mobile-deck-counter">
            0{roadmapActiveIdx + 1} / 0{ROADMAP_ITEMS.length}
          </span>
        </div>
      </div>
    </section>
  );
};
