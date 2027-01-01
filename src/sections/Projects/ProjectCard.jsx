import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, CheckCircle2, Plus, Store, Truck, Wheat } from 'lucide-react';
import { handleCardPointerMove } from '../../utils/cardSpotlight.js';
import { GithubMark } from '../../components/SocialIcons.jsx';
import { ThemeComparison } from './ThemeComparison.jsx';

export function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const [topic, setTopic] = useState(null);
  const detailsToggle = useRef(null);
  const activeHeading = useRef(null);
  const blocks = [...project.details.overview, ...project.details.story];

  useLayoutEffect(() => {
    if (topic && activeHeading.current) {
      const heading = activeHeading.current;
      const bounds = heading.getBoundingClientRect();
      const headerHeight = document.querySelector('.site-header')?.offsetHeight ?? 0;
      if (bounds.top < headerHeight || bounds.bottom > window.innerHeight) {
        heading.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    }
  }, [topic]);

  function closeFromEnd(toggle) {
    toggle.focus({ preventScroll: true });
    const bounds = toggle.getBoundingClientRect();
    const headerHeight = document.querySelector('.site-header')?.offsetHeight ?? 0;
    if (bounds.top < headerHeight || bounds.bottom > window.innerHeight) {
      toggle.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  function toggleDetails() {
    setExpanded(!expanded);
    setTopic(null);
  }

  return (
    <article
      className="project-card sheen-card"
      data-expanded={String(expanded)}
      aria-labelledby={`${project.id}-project-title`}
      onPointerMove={handleCardPointerMove}
    >
      {project.preview === 'compare' ? <ThemeComparison /> : <ProjectPreview project={project} />}

      <div className="project-copy">
        <div className="project-heading">
          <p className="project-kicker">{project.eyebrow}</p>
          <div className="project-title-row">
            <h3 id={`${project.id}-project-title`}>{project.title}</h3>
            <span className="project-status-meta">{project.statusLabel}</span>
          </div>
        </div>

        <p className="project-summary-clean">{project.summary}</p>

        <ul className="technology-tags" aria-label="Technology stack">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="project-actions">
          <span className="magnetic-hit">
            <button
              ref={detailsToggle}
              className="project-toggle animated-btn magnetic-action"
              type="button"
              data-cursor-label={expanded ? 'Less' : 'More'}
              aria-expanded={expanded}
              aria-controls={`${project.id}-description`}
              onClick={toggleDetails}
            >
              <span className="magnetic-content">
                {expanded ? 'Read less' : 'Read more'}
                <Plus className="project-toggle-icon" size={16} aria-hidden="true" />
              </span>
            </button>
          </span>
          <span className="magnetic-hit">
            <a
              className="button-primary animated-btn project-repo magnetic-action"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View on GitHub — ${project.title} (opens in a new tab)`}
              data-cursor-label="GitHub"
            >
              <span className="magnetic-content">
                <GithubMark />
                View on GitHub
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </a>
          </span>
        </div>
      </div>

      <div
        id={`${project.id}-description`}
        className="project-details"
        aria-hidden={!expanded}
        inert={!expanded}
      >
        <div className="project-details-body">
          <div className="project-topics" data-selected={Boolean(topic)}>
            {project.details.subtitle && (
              <p className="project-details-subtitle">{project.details.subtitle}</p>
            )}
            {blocks.map(({ title, paragraphs, items }, index) => {
              const open = topic === title;
              const panelId = project.id + '-topic-' + index;
              return (
                <div key={title}>
                  <h4>
                    <button
                      ref={open ? activeHeading : null}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setTopic(open ? null : title)}
                    >
                      {title}
                      <Plus size={18} aria-hidden="true" />
                    </button>
                  </h4>
                  <div className="project-topic" id={panelId} inert={!open} aria-hidden={!open}>
                    <div>
                      {paragraphs?.map((text) => <p key={text}>{text}</p>)}
                      {items && (
                        <ul>
                          {items.map((item) => (
                            <li key={item}>
                              <CheckCircle2 size={16} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <CloseArrow
                        label={title}
                        onClick={() => {
                          closeFromEnd(activeHeading.current);
                          setTopic(null);
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <CloseArrow
            label={project.title + ' details'}
            onClick={() => {
              closeFromEnd(detailsToggle.current);
              toggleDetails();
            }}
          />
        </div>
      </div>
    </article>
  );
}

function CloseArrow({ label, onClick }) {
  return (
    <button
      type="button"
      className="project-close-arrow"
      aria-label={'Close ' + label}
      onClick={onClick}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}

function ProjectPreview({ project }) {
  return (
    <div className="project-media">
      {project.image ? (
        <img
          className="project-image"
          src={project.image}
          alt={project.imageAlt}
          width="1280"
          height="720"
          loading="lazy"
        />
      ) : (
        <div className="project-placeholder croplift-preview">
          <svg className="croplift-route" viewBox="0 0 320 100" aria-hidden="true">
            <path d="M42 27 C100 27 82 54 144 54 M64 78 Q94 78 112 54 M176 54 C229 54 220 27 278 27" />
            <g transform="translate(26 11)"><Wheat size={28} /></g>
            <g transform="translate(45 66)"><Wheat size={22} /></g>
            <circle cx="160" cy="54" r="33" />
            <g transform="translate(141 35)"><Truck size={38} /></g>
            <g transform="translate(274 11)"><Store size={31} /></g>
            <circle cx="112" cy="54" r="4" />
            <circle cx="232" cy="38" r="4" />
          </svg>
          <strong>From farm to mandi</strong>
          <span>CropLift screenshots coming soon</span>
        </div>
      )}
    </div>
  );
}
