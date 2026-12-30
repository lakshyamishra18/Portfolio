import { SkillDesignIcon, SkillProgrammingIcon, SkillWebIcon } from './SkillIcons.jsx';

export const SKILL_FILTER_TABS = [
  { key: 'all', label: 'All Tracks' },
  { key: 'web', label: 'Web' },
  { key: 'code', label: 'Programming' },
  { key: 'design', label: 'Design' },
];

export const SKILL_TRACKS = [
  {
    key: 'web',
    title: 'Web engineering',
    description:
      'Building responsive, modern websites with clean structure, thoughtful styling, and interactive React interfaces.',
    meterLeftLabel: 'Foundation depth',
    meterRightLabel: 'Active build',
    meterTarget: '0.82',
    statusLabel: 'Actively building',
    toolsAriaLabel: 'Web development tools',
    tools: ['HTML', 'CSS', 'JavaScript', 'React'],
    icon: SkillWebIcon,
  },
  {
    key: 'code',
    title: 'Programming & algorithms',
    description:
      'Solving structured logic problems in Java and Python while developing clean algorithmic intuition across core Data Structures and Algorithms.',
    meterLeftLabel: 'Core coursework',
    meterRightLabel: 'Daily practice',
    meterTarget: '0.74',
    statusLabel: 'Daily practice',
    toolsAriaLabel: 'Programming foundations',
    tools: ['Java', 'DSA', 'Python'],
    icon: SkillProgrammingIcon,
  },
  {
    key: 'design',
    title: 'Design & workflow',
    description:
      'Mapping spacing scales, grids, and dual-theme prototypes in Figma, then shipping clean, well-documented commits through Git and GitHub.',
    meterLeftLabel: 'Visual systems',
    meterRightLabel: 'Version control',
    meterTarget: '0.84',
    statusLabel: 'Refining craft',
    toolsAriaLabel: 'Design and workflow tools',
    tools: ['Figma', 'GitHub'],
    icon: SkillDesignIcon,
  },
];

export const TOOL_NOTES = {
  HTML: 'Clean page structure and accessible semantics that work well across browsers.',
  CSS: 'Responsive grids, consistent spacing, and tailored layouts for desktop, tablet, and mobile.',
  JavaScript: 'Interactive features, smooth UI flows, and modern frontend logic.',
  React: 'Modular components and interactive interfaces built cleanly with JavaScript.',
  Java: 'Object-oriented fundamentals, collections, and structured problem-solving.',
  DSA: 'Practicing arrays, trees, recursion, and writing efficient solutions step by step.',
  Python: 'Clean scripting, quick prototypes, and building early foundations for AI/ML.',
  Figma: 'Planning layout hierarchy, spacing, and dual-theme designs before writing code.',
  GitHub: 'Tracking progress with clear commits and sharing my builds in the open.',
};
