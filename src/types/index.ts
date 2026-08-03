export type SkillCategory = 'all' | 'ai' | 'web' | 'systems';

export interface Skill {
  id: string;
  name: string;
  category: 'ai' | 'web' | 'systems';
  categoryLabel: string;
  percentage: number;
  description: string;
  iconClass: string;
}

export interface Project {
  id: string;
  title: string;
  badge: string;
  bannerClass?: string;
  iconClass: string;
  desc: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
}

export interface RoadmapMilestone {
  phaseNumber: number;
  phaseLabel: string;
  title: string;
  text: string;
  bullets: string[];
  iconClass: string;
  markerClass?: string;
  phaseClass?: string;
}

export type ActivationFunctionType = 'relu' | 'sigmoid' | 'tanh' | 'gelu';
