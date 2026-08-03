import { Skill } from '../types';

export const SKILLS_DATA: Skill[] = [
  {
    id: 'html',
    name: 'HTML',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    percentage: 95,
    description: 'Semantic HTML5 structuring, accessible web markup, modern page hierarchy, DOM forms.',
    iconClass: 'fa-brands fa-html5'
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    percentage: 92,
    description: 'Responsive layouts, Flexbox/Grid systems, CSS custom properties, micro-animations, glassmorphism.',
    iconClass: 'fa-brands fa-css3-alt'
  },
  {
    id: 'js',
    name: 'JavaScript',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    percentage: 90,
    description: 'Vanilla JS (ES6+), DOM manipulation, async functions, HTML5 Canvas physics, interactive UI logic.',
    iconClass: 'fa-brands fa-js'
  },
  {
    id: 'ts',
    name: 'TypeScript',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    percentage: 88,
    description: 'Strict type safety, interfaces, generic abstractions, modular component design, Vite integration.',
    iconClass: 'fa-solid fa-code'
  },
  {
    id: 'python',
    name: 'Python',
    category: 'ai',
    categoryLabel: 'AI / ML & Data Science',
    percentage: 88,
    description: 'Artificial Intelligence algorithms, data manipulation, automation scripting, machine learning concepts.',
    iconClass: 'fa-brands fa-python'
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    percentage: 85,
    description: 'Server-side web development, dynamic database integration, backend logic, web application security.',
    iconClass: 'fa-brands fa-php'
  },
  {
    id: 'c',
    name: 'C Programming',
    category: 'systems',
    categoryLabel: 'Systems & Engineering',
    percentage: 82,
    description: 'Low-level systems programming, data structures, algorithm optimization, pointers & memory management.',
    iconClass: 'fa-solid fa-microchip'
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'systems',
    categoryLabel: 'Systems & Engineering',
    percentage: 90,
    description: 'Version control, branch management, collaborative code hosting, commit workflows, project deployment.',
    iconClass: 'fa-brands fa-github'
  }
];
