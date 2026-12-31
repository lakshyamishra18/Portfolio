import { BrainCircuit, GitBranch, LayoutGrid, Terminal } from 'lucide-react';

export const ROADMAP_ITEMS = [
  {
    key: 'dsa',
    status: 'In Practice',
    title: 'Algorithmic Problem Solving',
    description:
      'I’m working on spotting patterns in unfamiliar problems. When can a sliding window replace a pair of nested loops?',
    focus: 'Java · DSA · Problem Solving',
    icon: Terminal,
  },
  {
    key: 'ui',
    status: 'Active Build',
    title: 'Web & Interface Design',
    description:
      'I want to follow a request from a button click to the database and back, including what happens when the connection drops.',
    focus: 'React · APIs · Databases',
    icon: LayoutGrid,
  },
  {
    key: 'ai',
    status: 'Exploring',
    title: 'Python & Data Science',
    description:
      'I’d like to take a small dataset, explore it in Python and see how much I can learn from a few well-chosen plots.',
    focus: 'Python · Maths · Data',
    icon: BrainCircuit,
  },
  {
    key: 'workflow',
    status: 'Getting Started',
    title: 'Exploring Open Source',
    description:
      'I’ve started exploring open source. My next step is to pick a small issue, understand the code around it and work through a pull request.',
    focus: 'Git · GitHub · Open Source',
    icon: GitBranch,
  },
];
