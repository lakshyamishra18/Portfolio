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
      'I build responsive pages and use React to handle interactions like switching themes or expanding a project card.',
    statusLabel: 'Responsive layouts and React interactions',
    toolsAriaLabel: 'Web development tools',
    tools: ['HTML', 'CSS', 'Bootstrap 5', 'JavaScript', 'React'],
    icon: SkillWebIcon,
  },
  {
    key: 'code',
    title: 'Programming & algorithms',
    description:
      'I’ve solved 90+ problems on LeetCode, mostly in Java. I also use Python for coursework and small programming exercises.',
    statusLabel: 'Problem solving and coursework',
    toolsAriaLabel: 'Programming foundations',
    tools: ['Java', 'DSA', 'Python'],
    icon: SkillProgrammingIcon,
  },
  {
    key: 'design',
    title: 'Design & workflow',
    description:
      'I’m learning to sketch layouts in Figma and use Git to keep track of how a project changes from one version to the next.',
    statusLabel: 'Interface design and version control',
    toolsAriaLabel: 'Design and workflow tools',
    tools: ['Git', 'GitHub', 'Figma', 'Prompt engineering'],
    icon: SkillDesignIcon,
  },
];

export const TOOL_NOTES = {
  HTML: 'Semantic page structure, links and forms, with labels that make fields easier to navigate.',
  CSS: 'Flexbox, Grid, responsive layouts and animations. I use CSS variables to keep both themes consistent.',
  'Bootstrap 5': 'I’ve worked with its responsive grid, utility classes and ready-made components.',
  JavaScript: 'DOM events, localStorage and API requests with fetch and Axios.',
  React: 'Components, props, state and effects, along with React Router and Context.',
  Java: 'Arrays, 2D arrays, strings, StringBuilder, ArrayList, recursion and the basics of object-oriented programming.',
  DSA: 'Binary search, including search on the answer. Bubble, selection, insertion, merge and quick sort. Two pointers, sliding windows, prefix and suffix sums, Kadane’s algorithm, the sieve and Big-O analysis. I’ve also practised backtracking with N-Queens and Sudoku, plus hashing, greedy algorithms and dynamic programming.',
  Python: 'Strings, lists, tuples, sets, dictionaries, functions, lambda expressions and OOP.',
  Git: 'I use branches to try changes, review diffs and keep related edits together in commits.',
  GitHub: 'I use it to share my projects, follow their history and explore open-source repositories.',
  Figma: 'I’m learning to design websites in Figma and explore how a page could look and feel before I start coding.',
  'Prompt engineering': 'Part of my coursework, with a focus on writing clear instructions and checking the results.',
};
