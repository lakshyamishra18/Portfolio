import { UnderstandIcon, PracticeIcon, RefineIcon } from './LearningIcons.jsx';

export const LEARNING_STEPS = [
  {
    key: 'understand',
    title: 'Understand first',
    body: 'Before writing a line of code, I break the problem into clear parts and think through edge cases so the approach actually makes sense.',
    note: 'Clarity on the “why” saves hours of messy fixes later.',
    icon: UnderstandIcon,
  },
  {
    key: 'practice',
    title: 'Learn by building',
    body: 'I test new ideas through small real projects and timed coding problems—where real gaps show up fast and turn into lasting intuition.',
    note: 'Building something real beats passive reading every time.',
    icon: PracticeIcon,
  },
  {
    key: 'refine',
    title: 'Refine the details',
    body: 'Once something works, I come back with fresh eyes to simplify the logic, tighten the layout, and polish the experience until it feels right.',
    note: 'The second pass is what turns working work into memorable work.',
    icon: RefineIcon,
  },
];
