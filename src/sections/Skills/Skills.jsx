import { useState } from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from '../../components/SectionHeading.jsx';
import { SKILL_FILTER_TABS, SKILL_TRACKS } from './skills.js';
import { moveTabFocus } from '../../utils/moveTabFocus.js';
import { SkillCard } from './SkillCard.jsx';

export const Skills = () => {
  const [skillFocus, setSkillFocus] = useState('all');

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="skills-header-bar">
          <div>
            <SectionHeading id="skills-title" text="What I’m working with." />
            <p className="skills-intro">
              What I’ve studied in college and practised in my own projects.
            </p>
          </div>

          <div className="skill-focus-tabs" role="tablist" onKeyDown={moveTabFocus} aria-label="Highlight skill area">
            {SKILL_FILTER_TABS.map((tab) => {
              const active = skillFocus === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  data-cursor-label="Filter"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  className={`skill-focus-tab ${active ? 'is-active' : ''}`}
                  onClick={() => setSkillFocus(tab.key)}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-focus-pill"
                      className="skill-focus-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 36 }}
                    />
                  )}
                  <span className="skill-focus-tab-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_TRACKS.map((track) => (
            <SkillCard key={track.key} track={track} skillFocus={skillFocus} />
          ))}
        </div>
      </div>
    </section>
  );
};
