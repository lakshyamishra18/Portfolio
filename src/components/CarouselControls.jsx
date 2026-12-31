import { ChevronLeft, ChevronRight } from 'lucide-react';
import { moveTabFocus } from '../utils/moveTabFocus.js';

export function CarouselControls({ children, items, activeIndex, onSelect, hint, label, itemName }) {
  const current = String(activeIndex + 1).padStart(2, '0');
  const total = String(items.length).padStart(2, '0');

  return (
    <>
      <div className="deck-frame">
        {children}
        <button
          type="button"
          className="deck-arrow deck-previous mobile-only"
          aria-label={'Previous ' + itemName}
          hidden={activeIndex === 0}
          onClick={() => onSelect(activeIndex - 1)}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="deck-arrow deck-next mobile-only"
          aria-label={'Next ' + itemName}
          hidden={activeIndex === items.length - 1}
          onClick={() => onSelect(activeIndex + 1)}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="mobile-deck-controls mobile-only" aria-label={label}>
        <span className="mobile-deck-hint">{hint}</span>
        <div
          className="mobile-deck-dots"
          role="tablist"
          onKeyDown={moveTabFocus}
          aria-label={'Select ' + itemName}
        >
          {items.map((item, index) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              tabIndex={activeIndex === index ? 0 : -1}
              aria-selected={activeIndex === index}
              aria-label={'View ' + itemName + ' ' + (index + 1) + ': ' + item.title}
              className={activeIndex === index ? 'mobile-deck-dot is-active' : 'mobile-deck-dot'}
              onClick={() => onSelect(index)}
            />
          ))}
        </div>
        <span className="mobile-deck-counter">
          {current} / {total}
        </span>
      </div>
    </>
  );
}
