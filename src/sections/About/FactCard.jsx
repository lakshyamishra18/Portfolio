import { useState } from 'react';
import { handleCardPointerMove } from '../../utils/cardSpotlight.js';

export function FactCard({ fact }) {
  const [isOpen, setIsOpen] = useState(false);
  const FactIcon = fact.icon;

  return (
    <div
      className={`sheen-card interactive-bento-tile ${isOpen ? 'is-flipped' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={isOpen}
      data-cursor-label={isOpen ? undefined : 'Peek'}
      data-cursor-pushed={isOpen ? 'true' : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          setIsOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setIsOpen(false);
      }}
      onClick={(event) => {
        const mouseHover = event.nativeEvent.pointerType === 'mouse' &&
          window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (event.detail === 0 || !mouseHover) {
          setIsOpen((open) => !open);
        }
      }}
      onBlur={() => setIsOpen(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsOpen(false);
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (!event.repeat) setIsOpen((open) => !open);
        }
      }}
      onMouseMove={handleCardPointerMove}
    >
      <div className="card-inner">
        <span className="fact-tile-top">
          <dt>{fact.label}</dt>
          <span className="fact-tile-icon" aria-hidden="true">
            <FactIcon size={16} />
          </span>
        </span>
        <div className="fact-value-swap">
          <dd aria-hidden={isOpen}>{fact.value}</dd>
          <dd className="fact-detail-note" aria-hidden={!isOpen}>{fact.detail}</dd>
        </div>
      </div>
    </div>
  );
}
