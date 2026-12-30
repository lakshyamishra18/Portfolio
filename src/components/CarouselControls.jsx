export function CarouselControls({ items, activeIndex, onSelect, hint, label, itemName }) {
  const current = String(activeIndex + 1).padStart(2, '0');
  const total = String(items.length).padStart(2, '0');

  return (
    <div className="mobile-deck-controls mobile-only" aria-label={label}>
      <span className="mobile-deck-hint">{hint}</span>
      <div className="mobile-deck-dots" role="tablist" aria-label={'Select ' + itemName}>
        {items.map((item, index) => (
          <button
            key={item.key}
            type="button"
            role="tab"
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
  );
}
