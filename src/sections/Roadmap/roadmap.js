import { BrainCircuit, GitBranch, LayoutGrid, Terminal } from 'lucide-react';

export const ROADMAP_ITEMS = [
  {
    key: 'dsa',
    status: 'In Practice',
    title: 'Algorithmic Problem Solving',
    description:
      'I’ve solved 90+ problems on LeetCode, mostly in Java. I’m working on recognising when a problem calls for a sliding window, binary search or backtracking.',
    focus: 'Java · DSA · Problem Solving',
    icon: Terminal,
  },
  {
    key: 'ui',
    status: 'Active Build',
    title: 'Web & Interface Design',
    description:
      'I’m using this portfolio to practise responsive layouts, keyboard navigation and React interactions. My next goal is to learn how the front end and server work together.',
    focus: 'React · JavaScript · Figma',
    icon: LayoutGrid,
  },
  {
    key: 'ai',
    status: 'Exploring',
    title: 'Python & Data Science',
    description:
      'I’m curious about how maths and Python can help me make sense of data. I’d like to explore data science before choosing a specialisation.',
    focus: 'Python · Maths · Data',
    icon: BrainCircuit,
  },
  {
    key: 'workflow',
    status: 'Getting Started',
    title: 'Exploring Open Source',
    description:
      'I’m starting to explore open source by reading project documentation and following how changes move from an issue to a pull request.',
    focus: 'Git · GitHub · Open Source',
    icon: GitBranch,
  },
];
