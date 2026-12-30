import { BrainCircuit, GitBranch, LayoutGrid, Terminal } from 'lucide-react';

export const ROADMAP_ITEMS = [
  {
    key: 'dsa',
    status: 'Daily Practice',
    title: 'Algorithmic Problem Solving',
    description:
      'Building speed and clarity across recursion, binary search, and dynamic programming in Java through daily practice on LeetCode and Codeforces.',
    focus: 'Java · DSA · Problem Solving',
    icon: Terminal,
  },
  {
    key: 'ui',
    status: 'Active Build',
    title: 'Web & Interface Design',
    description:
      'Turning Figma ideas into fast, responsive React websites with clean typography, smooth interactions, and consistent craft across devices.',
    focus: 'React · JavaScript · Figma',
    icon: LayoutGrid,
  },
  {
    key: 'ai',
    status: 'Exploring',
    title: 'Python & AI Foundations',
    description:
      'Strengthening my Python, mathematics, and data fundamentals early to build a solid runway for upcoming AI and machine learning coursework.',
    focus: 'Python · Math · CSE (AI)',
    icon: BrainCircuit,
  },
  {
    key: 'workflow',
    status: 'Continuous',
    title: 'Building in Public',
    description:
      'Writing cleaner code, keeping clear project histories on GitHub, and steadily shipping projects that solve real problems.',
    focus: 'Git · GitHub · Clean Code',
    icon: GitBranch,
  },
];
