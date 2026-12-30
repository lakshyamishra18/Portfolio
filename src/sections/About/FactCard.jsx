import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight.js';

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
      onClick={() => setIsOpen((open) => !open)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsOpen((open) => !open);
        }
      }}
      onMouseMove={handleCardPointerMove}
      onMouseLeave={() => {
        if (isOpen && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          setIsOpen(false);
        }
      }}
    >
      <div className="card-inner">
        <span className="fact-tile-top">
          <dt>{fact.label}</dt>
          <span className="fact-tile-icon" aria-hidden="true">
            <FactIcon size={16} />
          </span>
        </span>
        <div className="fact-value-swap">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.dd
              key={isOpen ? 'back' : 'front'}
              className={isOpen ? 'fact-detail-note' : undefined}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
            >
              {isOpen ? fact.detail : fact.value}
            </motion.dd>
          </AnimatePresence>
        </div>
        <span className="fact-tap-hint" aria-hidden="true">
          {isOpen ? 'Tap to reset' : 'Tap to peek →'}
        </span>
      </div>
    </div>
  );
}
