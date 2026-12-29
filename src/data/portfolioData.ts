import {
  Building2,
  BrainCircuit,
  Calendar,
  Compass,
  GitBranch,
  GraduationCap,
  LayoutGrid,
  Terminal,
} from 'lucide-react';
import {
  DrawerCodeforcesIcon,
  DrawerEmailIcon,
  DrawerGithubIcon,
  DrawerLeetcodeIcon,
  DrawerLinkedinIcon,
  LearningIcon01,
  LearningIcon02,
  LearningIcon03,
  SkillDesignIcon,
  SkillProgrammingIcon,
  SkillWebIcon,
  SocialCodeforcesIcon,
  SocialEmailIcon,
  SocialGithubIcon,
  SocialLeetcodeIcon,
  SocialLinkedinIcon,
} from '../components/PortfolioArtwork';
import portraitDarkImg from '../assets/images/portrait_dark_matte_1797673575765.jpg';
import portraitLightImg from '../assets/images/portrait_light_matte_1797673666745.jpg';
import type {
  AboutFact,
  LearningStep,
  NavItem,
  ProjectItem,
  RoadmapItem,
  SkillFocusKey,
  SkillTrackConfig,
  SocialProfile,
} from '../types/portfolio';

export const PROFILE_PORTRAIT_DARK = portraitDarkImg;
export const PROFILE_PORTRAIT_LIGHT = portraitLightImg;

export const HERO_NAME_LINE_1 = 'Hi, I’m Lakshya';
export const HERO_NAME_LINE_2 = 'Mishra.';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'roadmap', label: 'Roadmap', href: '#roadmap' },
  { id: 'projects', label: 'Projects', href: '#projects' },
];

export const HERO_ROLES: readonly string[] = [
  'Building clean, responsive web experiences from scratch',
  'Studying Computer Science & AI at GLA University',
  'Sharpening problem-solving through Java & DSA every day',
  'Turning Figma concepts into real, working products',
];

export const ABOUT_FACTS: readonly AboutFact[] = [
  {
    key: 'course',
    label: 'DEGREE TRACK',
    value: 'B.Tech CSE (AI)',
    detail: 'Core CS, discrete math, algorithms & AI foundations',
    icon: GraduationCap,
  },
  {
    key: 'year',
    label: 'STANDING',
    value: '1st Year',
    detail: 'Building strong engineering & design habits from day one',
    icon: Calendar,
  },
  {
    key: 'university',
    label: 'UNIVERSITY',
    value: 'GLA University',
    detail: 'Mathura, India · Class of 2029',
    icon: Building2,
  },
  {
    key: 'now',
    label: 'CURRENT FOCUS',
    value: 'Learning & building',
    detail: 'Shipping real web projects alongside daily DSA practice',
    icon: Compass,
  },
];

export const LEARNING_STEPS: readonly LearningStep[] = [
  {
    key: 'understand',
    title: 'Understand first',
    body: 'Before writing a line of code, I break the problem into clear parts and think through edge cases so the approach actually makes sense.',
    note: 'Clarity on the “why” saves hours of messy fixes later.',
    icon: LearningIcon01,
  },
  {
    key: 'practice',
    title: 'Learn by building',
    body: 'I test new ideas through small real projects and timed coding problems—where real gaps show up fast and turn into lasting intuition.',
    note: 'Building something real beats passive reading every time.',
    icon: LearningIcon02,
  },
  {
    key: 'refine',
    title: 'Refine the details',
    body: 'Once something works, I come back with fresh eyes to simplify the logic, tighten the layout, and polish the experience until it feels right.',
    note: 'The second pass is what turns working work into memorable work.',
    icon: LearningIcon03,
  },
];

export const SKILL_FILTER_TABS: readonly { key: SkillFocusKey; label: string }[] = [
  { key: 'all', label: 'All Tracks' },
  { key: 'web', label: 'Web' },
  { key: 'code', label: 'Programming' },
  { key: 'design', label: 'Design' },
];

export const SKILL_TRACKS: readonly SkillTrackConfig[] = [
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

export const TOOL_NOTES: Record<string, string> = {
  HTML: 'Clean page structure and accessible semantics that work well across browsers.',
  CSS: 'Responsive grids, consistent spacing, and tailored layouts for desktop, tablet, and mobile.',
  JavaScript: 'Interactive features, smooth UI flows, and modern frontend logic.',
  React: 'Modular components and interactive interfaces built cleanly with TypeScript.',
  Java: 'Object-oriented fundamentals, collections, and structured problem-solving.',
  DSA: 'Practicing arrays, trees, recursion, and writing efficient solutions step by step.',
  Python: 'Clean scripting, quick prototypes, and building early foundations for AI/ML.',
  Figma: 'Planning layout hierarchy, spacing, and dual-theme designs before writing code.',
  GitHub: 'Tracking progress with clear commits and sharing my builds in the open.',
};

export const ROADMAP_ITEMS: readonly RoadmapItem[] = [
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
    focus: 'React · TypeScript · Figma',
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

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'portfolio',
    eyebrow: 'PERSONAL PROJECT',
    title: 'Personal Portfolio',
    statusLabel: 'Live',
    summary:
      'My personal space on the web to introduce who I am, share what I’m learning, and showcase the projects I build. Designed from scratch to feel clean, approachable, and effortless to explore on any screen—in both dark and light mode.',
    details:
      'I wanted my first major web project to represent me honestly—not a generic template, but something I imagined, designed, and built myself from the ground up. As I grow through college and build more work, this site grows right alongside me.',
    highlights: [
      {
        label: 'Built for Every Visitor',
        text: 'Clear layout and plain storytelling so recruiters, peers, and non-technical visitors can understand who I am and what I do in under a minute.',
      },
      {
        label: 'Two Visual Moods',
        text: 'Crafted in both deep navy and crisp daylight themes—and you can preview both side-by-side right here using the slider.',
      },
      {
        label: 'Thoughtful on Every Screen',
        text: 'Tailored layouts and touch-friendly navigation so browsing feels just as comfortable on a phone or tablet as it does on a laptop.',
      },
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Figma', 'Formspree'],
  },
];

export const SOCIAL_PROFILES: readonly SocialProfile[] = [
  {
    key: 'email',
    label: 'Email',
    drawerLabel: 'Mail',
    href: 'mailto:lakshyamishra066@gmail.com',
    ariaLabel: 'Email Lakshya',
    cursorLabel: 'Mail',
    external: false,
    icon: SocialEmailIcon,
    drawerIcon: DrawerEmailIcon,
  },
  {
    key: 'github',
    label: 'GitHub',
    drawerLabel: 'GitHub',
    href: 'https://github.com/lakshyamishra18',
    ariaLabel: 'Lakshya on GitHub',
    external: true,
    icon: SocialGithubIcon,
    drawerIcon: DrawerGithubIcon,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    drawerLabel: 'LinkedIn',
    href: 'https://www.linkedin.com/in/lakshya-mishra-53b80b434/',
    ariaLabel: 'Lakshya on LinkedIn',
    external: true,
    icon: SocialLinkedinIcon,
    drawerIcon: DrawerLinkedinIcon,
  },
  {
    key: 'leetcode',
    label: 'LeetCode',
    drawerLabel: 'LeetCode',
    href: 'https://leetcode.com/u/Laksh_ya18/',
    ariaLabel: 'Lakshya on LeetCode',
    external: true,
    icon: SocialLeetcodeIcon,
    drawerIcon: DrawerLeetcodeIcon,
  },
  {
    key: 'codeforces',
    label: 'Codeforces',
    drawerLabel: 'CF',
    href: 'https://codeforces.com/profile/laksh_ya18',
    ariaLabel: 'Lakshya on Codeforces',
    external: true,
    icon: SocialCodeforcesIcon,
    drawerIcon: DrawerCodeforcesIcon,
  },
];
