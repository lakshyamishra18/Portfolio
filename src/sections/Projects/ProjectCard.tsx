import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import {
  ComparisonSliderIcon,
  PlaceholderImageIcon,
} from '../../components/PortfolioArtwork';
import type { ProjectItem } from '../../types/portfolio';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  const [reveal, setReveal] = useState(50);
  const [userControlled, setUserControlled] = useState(false);
  const [keyboardActive, setKeyboardActive] = useState(false);
  const [edgeBounce, setEdgeBounce] = useState<'left' | 'right' | null>(null);
  const [lightLoaded, setLightLoaded] = useState(true);
  const [darkLoaded, setDarkLoaded] = useState(true);

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      e.key === 'ArrowLeft' ||
      e.key === 'ArrowRight' ||
      e.key === 'ArrowUp' ||
      e.key === 'ArrowDown'
    ) {
      setUserControlled(true);
      setKeyboardActive(true);
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowDown') && reveal <= 0) {
        setEdgeBounce('left');
        setTimeout(() => setEdgeBounce(null), 260);
      } else if ((e.key === 'ArrowRight' || e.key === 'ArrowUp') && reveal >= 100) {
        setEdgeBounce('right');
        setTimeout(() => setEdgeBounce(null), 260);
      }
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = Number(e.target.value);
    setUserControlled(true);
    setReveal(nextVal);
    if (!keyboardActive) {
      if (nextVal === 0) {
        setEdgeBounce('left');
        setTimeout(() => setEdgeBounce(null), 260);
      } else if (nextVal === 100) {
        setEdgeBounce('right');
        setTimeout(() => setEdgeBounce(null), 260);
      }
    }
  };

  const bothFailed = !lightLoaded && !darkLoaded;
  const singleTheme =
    lightLoaded && !darkLoaded
      ? 'light'
      : !lightLoaded && darkLoaded
        ? 'dark'
        : undefined;

  return (
    <article
      className="project-card sheen-card"
      data-expanded={String(expanded)}
      aria-labelledby={`${project.id}-project-title`}
      onMouseMove={handleCardPointerMove}
    >
      <div className="project-media" data-cursor-label="Drag">
        <div className="project-placeholder" hidden={!bothFailed}>
          <PlaceholderImageIcon />
          <strong>Project preview</strong>
          <span>Preview image unavailable</span>
        </div>

        <div
          className="project-showcase"
          hidden={bothFailed}
          data-single={singleTheme}
          data-scroll-compare={userControlled ? 'manual' : 'auto'}
          data-keyboard-active={String(keyboardActive)}
          data-edge-bounce={edgeBounce ?? undefined}
          style={{ '--reveal': `${reveal}%` } as React.CSSProperties}
        >
          <img
            className="project-image comparison-light"
            src="/assets/portfolio-full-light.jpg"
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            data-preview-theme="light"
            alt="Lakshya Mishra portfolio in light theme"
            referrerPolicy="no-referrer"
            onLoad={() => setLightLoaded(true)}
            onError={() => setLightLoaded(false)}
          />
          <div className="comparison-dark">
            <img
              className="project-image"
              src="/assets/portfolio-full-dark.jpg"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              data-preview-theme="dark"
              alt="Lakshya Mishra portfolio in dark theme"
              referrerPolicy="no-referrer"
              onLoad={() => setDarkLoaded(true)}
              onError={() => setDarkLoaded(false)}
            />
          </div>

          <span className="comparison-divider" aria-hidden="true">
            <span>
              <ComparisonSliderIcon />
            </span>
          </span>

          <div className="showcase-preset-bar" role="group" aria-label="Theme split presets">
            <button
              type="button"
              data-cursor-label="View"
              className={reveal >= 95 ? 'is-active' : ''}
              onClick={() => {
                setUserControlled(true);
                setKeyboardActive(false);
                setReveal(100);
              }}
            >
              Dark
            </button>
            <button
              type="button"
              data-cursor-label="View"
              className={reveal > 40 && reveal < 60 ? 'is-active' : ''}
              onClick={() => {
                setUserControlled(true);
                setKeyboardActive(false);
                setReveal(50);
              }}
            >
              50/50
            </button>
            <button
              type="button"
              data-cursor-label="View"
              className={reveal <= 5 ? 'is-active' : ''}
              onClick={() => {
                setUserControlled(true);
                setKeyboardActive(false);
                setReveal(0);
              }}
            >
              Light
            </button>
          </div>

          <input
            className="comparison-range"
            type="range"
            min={0}
            max={100}
            value={reveal}
            onPointerDown={() => {
              setUserControlled(true);
              setKeyboardActive(false);
            }}
            onKeyDown={handleSliderKeyDown}
            onBlur={() => setKeyboardActive(false)}
            onChange={handleSliderChange}
            aria-label="Compare dark and light portfolio themes"
            aria-valuetext={`${reveal}% dark, ${100 - reveal}% light`}
          />
        </div>
      </div>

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
};
