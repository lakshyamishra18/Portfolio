import { UnderstandIcon, PracticeIcon, RefineIcon } from './LearningIcons.jsx';

export const LEARNING_STEPS = [
  {
    key: 'understand',
    title: 'Understand first',
    body: 'Before I write a binary search, I work out what I’m searching for and which half I can safely rule out.',
    note: 'Can I explain why the answer is still in range?',
    icon: UnderstandIcon,
  },
  {
    key: 'practice',
    title: 'Learn by building',
    body: 'I try out a concept in a small project. A contact form, for example, gives me a reason to use React state, validation and fetch together.',
    note: 'What should happen if the request fails?',
    icon: PracticeIcon,
  },
  {
    key: 'refine',
    title: 'Refine the details',
    body: 'Once a solution works, I revisit it. I look for a simpler way to express the logic and check how much time and space it needs.',
    note: 'Can I make the next read easier?',
    icon: RefineIcon,
  },
];
