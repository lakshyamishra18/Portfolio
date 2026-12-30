import { CarouselControls } from '../../components/CarouselControls.jsx';
import { SectionHeading } from '../../components/SectionHeading.jsx';
import { ROADMAP_ITEMS } from './roadmap.js';
import { useCarousel } from '../../hooks/useCarousel.js';
import { handleCardPointerMove } from '../../utils/cardSpotlight.js';

export const Roadmap = () => {
  const { containerRef, activeIndex, setActiveIndex, handleScroll, showCard } = useCarousel(
    ROADMAP_ITEMS.length,
  );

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

        <div ref={containerRef} className="roadmap-grid" onScroll={handleScroll}>
          {ROADMAP_ITEMS.map((item, index) => {
            const TrackIcon = item.icon;
            const isDeckActive = activeIndex === index;
            return (
              <article
                key={item.key}
                className={`roadmap-card sheen-card ${isDeckActive ? 'is-mobile-deck-active' : ''}`}
                onClick={() => setActiveIndex(index)}
                onMouseMove={handleCardPointerMove}
              >
                <div className="card-inner">
                  <div className="roadmap-card-top">
                    <span className="roadmap-icon" aria-hidden="true">
                      <TrackIcon size={18} />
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

        <CarouselControls
          items={ROADMAP_ITEMS}
          activeIndex={activeIndex}
          onSelect={showCard}
          hint="Swipe tracks"
          label="Roadmap navigation"
          itemName="roadmap track"
        />
      </div>
    </section>
  );
};
