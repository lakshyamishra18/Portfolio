import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Store, Truck, Wheat } from 'lucide-react';
import { handleCardPointerMove } from '../../utils/cardSpotlight.js';
import { GithubMark } from '../../components/SocialIcons.jsx';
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
      {project.preview === 'compare' ? <ThemeComparison /> : <ProjectPreview project={project} />}

      <div className="project-copy project-copy--fluid">
        <div className="project-heading">
          <p className="project-kicker">{project.eyebrow}</p>
          <div className="project-title-row">
            <h3 id={`${project.id}-project-title`}>{project.title}</h3>
            <span className="project-status-meta">{project.statusLabel}</span>
          </div>
        </div>

        <div id={`${project.id}-description`} className="project-fluid-copy">
          <div className="project-summary" aria-hidden={expanded}>
            <p className="project-summary-clean">{project.summary}</p>
          </div>
          <div className="project-details-expanded" aria-hidden={!expanded}>
            <div className="project-details-lead">
              <h4>About this project</h4>
              <p>{project.details}</p>
            </div>
            <ul className="project-highlights-list">
              {project.highlights.map((item) => (
                <li key={item.label}>
                  <CheckCircle2 size={14} className="project-highlight-icon" aria-hidden="true" />
                  <span>
                    <strong>{item.label}</strong>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="technology-tags" aria-label="Technology stack">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="project-actions">
          <button
            className="project-toggle animated-btn magnetic-action"
            type="button"
            data-cursor-label={expanded ? 'Less' : 'More'}
            aria-expanded={expanded}
            aria-controls={`${project.id}-description`}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span className="magnetic-content">
              {expanded ? 'Read less' : 'Read more'}
              <span className="project-toggle-arrow" aria-hidden="true">
                ↓
              </span>
            </span>
          </button>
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
        </div>
      </div>
    </article>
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
          <div className="croplift-route" aria-hidden="true">
            <Wheat />
            <Truck />
            <Store />
          </div>
          <strong>From farm to mandi</strong>
          <span>CropLift screenshots coming soon</span>
        </div>
      )}
    </div>
  );
}
