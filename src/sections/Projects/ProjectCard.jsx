import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight.js';
import { ThemeComparison } from './ThemeComparison.jsx';

export function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className="project-card sheen-card"
      data-expanded={String(expanded)}
      aria-labelledby={`${project.id}-project-title`}
      onMouseMove={handleCardPointerMove}
    >
      {project.preview === 'compare' && <ThemeComparison />}

      <div className="project-copy project-copy--fluid">
        <div className="project-heading">
          <p className="project-kicker">{project.eyebrow}</p>
          <div className="project-title-row">
            <h3 id={`${project.id}-project-title`}>{project.title}</h3>
            <span className="project-status-meta">{project.statusLabel}</span>
          </div>
        </div>

        <div id={`${project.id}-description`} className="project-fluid-copy">
          <AnimatePresence mode="wait" initial={false}>
            {!expanded ? (
              <motion.p
                key="summary"
                className="project-summary-clean"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
              >
                {project.summary}
              </motion.p>
            ) : (
              <motion.div
                key="details"
                className="project-details-expanded"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
              >
                <p className="project-details-lead">{project.details}</p>
                <ul className="project-highlights-list">
                  {project.highlights.map((item) => (
                    <li key={item.label}>
                      <CheckCircle2
                        size={14}
                        className="project-highlight-icon"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>{item.label}:</strong> {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ul className="technology-tags" aria-label="Technology stack">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <button
          className="project-toggle animated-btn"
          type="button"
          data-cursor-label={expanded ? 'Less' : 'More'}
          aria-expanded={expanded}
          aria-controls={`${project.id}-description`}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span className="project-toggle-inner">
            {expanded ? (
              <>
                Read less <span aria-hidden="true">↑</span>
              </>
            ) : (
              <>
                Read more <span aria-hidden="true">↓</span>
              </>
            )}
          </span>
        </button>
      </div>
    </article>
  );
}
