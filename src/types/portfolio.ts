import type React from 'react';
import type { LucideIcon } from 'lucide-react';

export type ThemeMode = 'dark' | 'light';
export type SkillFocusKey = 'all' | 'web' | 'code' | 'design';
export type SkillTrackKey = 'web' | 'code' | 'design';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProjectHighlight {
  label: string;
  text: string;
}

export interface ProjectItem {
  id: string;
  eyebrow: string;
  title: string;
  statusLabel: string;
  summary: string;
  details: string;
  highlights: ProjectHighlight[];
  tags: string[];
}

export interface AboutFact {
  key: string;
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
}

export interface LearningStep {
  key: string;
  title: string;
  body: string;
  note: string;
  icon: React.ComponentType;
}

export interface SkillTrackConfig {
  key: SkillTrackKey;
  title: string;
  description: string;
  meterLeftLabel: string;
  meterRightLabel: string;
  meterTarget: string;
  statusLabel: string;
  toolsAriaLabel: string;
  tools: string[];
  icon: React.ComponentType;
}

export interface RoadmapItem {
  key: string;
  status: string;
  title: string;
  description: string;
  focus: string;
  icon: LucideIcon;
}

export interface SocialProfile {
  key: string;
  label: string;
  drawerLabel: string;
  href: string;
  ariaLabel: string;
  cursorLabel?: string;
  external?: boolean;
  icon: React.ComponentType;
  drawerIcon: React.ComponentType;
}
