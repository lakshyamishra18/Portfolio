import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT } from '../../utils/cardSpotlight.js';
import { TOOL_NOTES } from './skills.js';

export function SkillCard({ track, skillFocus }) {
  const TrackIcon = track.icon;
  const noteId = useId();
  const [activeTool, setActiveTool] = useState(null);

  return (
    <article className="skill-group" data-highlighted={track.key === skillFocus}>
      <div className="skill-group-heading">
        <span className="skill-icon" aria-hidden="true"><TrackIcon /></span>
        <h3>{track.title}</h3>
      </div>
      <p className="skill-summary">{track.description}</p>
      <div className="skill-group-tools">
        <span className="learning-status">{track.statusLabel}</span>
        <ul className="skill-tools" aria-label={track.toolsAriaLabel}>
          {track.tools.map((tool) => (
            <li key={tool}>
              <button
                type="button"
                data-cursor-label={activeTool === tool ? 'Close' : 'Details'}
                className="skill-tool-btn"
                aria-expanded={activeTool === tool}
                aria-controls={noteId}
                onClick={() => setActiveTool(activeTool === tool ? null : tool)}
              >
                <span>{tool}</span>
                <span className="skill-disclosure" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        <div id={noteId} className="skill-note-region" aria-live="polite">
          <AnimatePresence initial={false} mode="popLayout">
            {activeTool && (
              <motion.p
                key={activeTool}
                className="skill-tool-note"
                initial={{ clipPath: 'inset(0 0 100% 0)', y: -4 }}
                animate={{ clipPath: 'inset(0)', y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
              >
                <strong>{activeTool}</strong> {TOOL_NOTES[activeTool]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}
