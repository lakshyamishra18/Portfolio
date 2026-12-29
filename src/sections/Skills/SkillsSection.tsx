import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeading } from '../../components/SectionHeading';
import { SKILL_FILTER_TABS, SKILL_TRACKS, TOOL_NOTES } from '../../data/portfolioData';
import type { SkillFocusKey, SkillTrackKey } from '../../types/portfolio';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight';
// Styles: ./SkillsSection.css (loaded in <head> via src/styles/app.css)

export const SkillsSection: React.FC = () => {
  const [skillFocus, setSkillFocus] = useState<SkillFocusKey>('all');
  const [selectedTools, setSelectedTools] = useState<Record<SkillTrackKey, string | null>>({
    web: null,
    code: null,
    design: null,
  });

  const toggleSkillTool = (track: SkillTrackKey, tool: string) => {
    setSelectedTools((prev) => ({
      ...prev,
      [track]: prev[track] === tool ? null : tool,
    }));
  };

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="skills-header-bar">
          <div>
            <SectionHeading id="skills-title" text="What I’m working with." />
            <p className="skills-intro">
              The languages, tools, and habits I’m building across college coursework and
              personal projects. Tap any skill to see how I use it.
            </p>
          </div>

          <div className="skill-focus-tabs" role="tablist" aria-label="Highlight skill area">
            {SKILL_FILTER_TABS.map((tab) => {
              const active = skillFocus === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  data-cursor-label="Filter"
                  aria-selected={active}
                  className={`skill-focus-tab animated-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setSkillFocus(tab.key)}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-focus-pill"
                      className="skill-focus-tab-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="skill-focus-tab-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_TRACKS.map((track) => {
            const TrackIcon = track.icon;
            const isDimmed = skillFocus !== 'all' && skillFocus !== track.key;
            const isSpotlight = skillFocus === track.key;
            const activeTool = selectedTools[track.key];

            return (
              <article
                key={track.key}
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
                            className={`skill-tool-btn ${
                              activeTool === tool ? 'is-selected' : ''
                            }`}
                            aria-pressed={activeTool === tool}
                            onClick={() => toggleSkillTool(track.key, tool)}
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
          })}
        </div>
      </div>
    </section>
  );
};
