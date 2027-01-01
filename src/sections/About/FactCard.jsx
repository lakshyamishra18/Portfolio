import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { handleCardPointerMove } from '../../utils/cardSpotlight.js';

function canHover() {
  return window.matchMedia('(min-width: 1101px) and (hover: hover) and (pointer: fine)').matches;
}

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
        if (event.pointerType === 'mouse' && canHover()) {
          setIsOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse' && canHover()) setIsOpen(false);
      }}
      onClick={(event) => {
        const mouseHover = event.nativeEvent.pointerType === 'mouse' && canHover();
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
      onPointerMove={handleCardPointerMove}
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
        <span className="fact-touch-hint" aria-hidden="true">
          {isOpen ? 'Tap to close' : 'Tap to peek'}
          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </span>
      </div>
    </div>
  );
}
