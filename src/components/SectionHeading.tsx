import React from 'react';

interface SectionHeadingProps {
  text: string;
  id: string;
  className?: string;
}

/**
 * Crisp, zero-delay editorial section heading with scroll-linked accent rail.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = React.memo(
  ({ text, id, className }) => (
    <div className={`section-heading-wrap ${className ?? ''}`} data-scroll-heading={id}>
      <h2 id={id} className="section-heading-title">
        {text}
      </h2>
      <span className="section-scroll-rail" aria-hidden="true">
        <span className="section-scroll-rail-fill" data-scroll-rail={id} />
      </span>
    </div>
  )
);
