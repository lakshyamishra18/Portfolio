import { UnderstandIcon, PracticeIcon, RefineIcon } from './LearningIcons.jsx';

export const LEARNING_STEPS = [
  {
    key: 'understand',
    title: 'Understand first',
    body: 'I start with a sorted list and a target. I compare the target with the middle value and work out which half I can safely discard.',
    note: 'Can I explain why the answer is still in range?',
    icon: UnderstandIcon,
  },
  {
    key: 'practice',
    title: 'Try it by hand',
    body: 'I trace the search on paper, then write it in Java. A list with just one element is a handy way to catch a mistake in the loop.',
    note: 'What if the target isn’t in the list?',
    icon: PracticeIcon,
  },
  {
    key: 'refine',
    title: 'Refine the details',
    body: 'Once the search works, I try a variation. If a number appears several times, I want the first match, so I keep looking to the left.',
    note: 'What changes when there are duplicates?',
    icon: RefineIcon,
  },
];
