import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight.js';
import { TOOL_NOTES } from './skills.js';

export function SkillCard({ track, skillFocus }) {
  const TrackIcon = track.icon;
  const isDimmed = skillFocus !== 'all' && skillFocus !== track.key;
  const isSpotlight = skillFocus === track.key;
  const [activeTool, setActiveTool] = useState(null);

  return (
    <article
      className={`skill-card sheen-card ${isDimmed ? 'is-dimmed' : ''} ${
        isSpotlight ? 'is-spotlight' : ''
      }`}
      onMouseMove={handleCardPointerMove}
    >
      <div className="card-inner">
        <div className="skill-card-heading">
          <span className="skill-icon" aria-hidden="true">
            <TrackIcon />
          </span>
          <h3>{track.title}</h3>
        </div>

        <p>{track.description}</p>

        <div className="skill-meter" aria-hidden="true">
          <div className="skill-meter-meta">
            <span>{track.meterLeftLabel}</span>
            <span>{track.meterRightLabel}</span>
          </div>
          <div className="skill-meter-track">
            <span
              className="skill-meter-fill"
              data-meter-target={track.meterTarget}
              style={{ transform: `scaleX(${track.meterTarget})` }}
            />
          </div>
        </div>

        <div className="skill-card-footer">
          <span className="learning-status">{track.statusLabel}</span>
          <ul className="skill-tools" aria-label={track.toolsAriaLabel}>
            {track.tools.map((tool) => (
              <li key={tool}>
                <button
                  type="button"
                  data-cursor-label="Peek"
                  className={`skill-tool-btn ${activeTool === tool ? 'is-selected' : ''}`}
                  aria-pressed={activeTool === tool}
                  onClick={() => setActiveTool(activeTool === tool ? null : tool)}
                >
                  {tool}
                </button>
              </li>
            ))}
          </ul>

          <AnimatePresence mode="popLayout">
            {activeTool && (
              <motion.p
                key={activeTool}
                className="skill-tool-note"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
              >
                <strong>{activeTool}:</strong> {TOOL_NOTES[activeTool]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}
