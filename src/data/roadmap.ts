import { RoadmapMilestone } from '../types';

export const ROADMAP_DATA: RoadmapMilestone[] = [
  {
    phaseNumber: 1,
    phaseLabel: 'Phase 1 • Academic Foundation (Present)',
    title: 'BIT Student at IFM & Skill Mastery',
    text: 'Excelling in the Bachelor of Science in Information Technology program at the Institute of Finance Management (IFM), Tanzania. Building practical software projects in HTML, CSS, JavaScript, TypeScript, Python, PHP, C Programming, and Git/GitHub.',
    bullets: [
      'Complete BIT degree at IFM Tanzania with academic distinction.',
      'Engineer practical systems including Smart Attendance Systems & Web Apps.'
    ],
    iconClass: 'fa-solid fa-graduation-cap'
  },
  {
    phaseNumber: 2,
    phaseLabel: 'Phase 2 • Near Term (Software Development)',
    title: 'Developing Intelligent Web & Software Solutions',
    text: 'Transitioning into professional software engineering, focusing on web development, cybersecurity, and intelligent data systems that address real-world community and business challenges.',
    bullets: [
      'Develop responsive, secure full-stack web platforms and backend services.',
      'Integrate machine learning modules and AI automation into production software.'
    ],
    iconClass: 'fa-solid fa-laptop-code',
    markerClass: 'marker-mid',
    phaseClass: 'phase-mid'
  },
  {
    phaseNumber: 3,
    phaseLabel: 'Phase 3 • Long Term Career Goal',
    title: 'Professional AI Engineer & Software Developer',
    text: 'Fulfilling the vision of becoming a professional AI Engineer and Software Developer building state-of-the-art intelligent solutions for real-world problems.',
    bullets: [
      'Lead AI engineering initiatives and high-impact software systems.',
      'Architect intelligent, safe, and scalable solutions for real-world application.'
    ],
    iconClass: 'fa-solid fa-brain',
    markerClass: 'marker-long',
    phaseClass: 'phase-long'
  }
];
