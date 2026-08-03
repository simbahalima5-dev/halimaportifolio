import { Project } from '../types';

export const PROJECTS_DATA: Record<string, Project> = {
  portfolio: {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    badge: 'Web Development',
    bannerClass: '',
    iconClass: 'fa-solid fa-laptop-code',
    desc: 'A modern, dynamic personal portfolio website engineered with Vite + TypeScript to showcase skills, academic achievements, projects, and career goals with interactive visualizers and responsive glassmorphism design.',
    features: [
      'Responsive layout with dark theme & neon accents',
      'Interactive neural network canvas background physics',
      'In-browser neural activation visualizer micro-app (GELU, ReLU, Sigmoid, Tanh)',
      'Optimized semantic HTML structure & clean TypeScript architecture'
    ],
    techStack: ['Vite', 'TypeScript', 'HTML5', 'CSS3', 'Git & GitHub'],
    githubUrl: 'https://github.com'
  },
  attendance: {
    id: 'attendance',
    title: 'Smart Attendance System',
    badge: 'AI & Software App',
    bannerClass: 'banner-vision',
    iconClass: 'fa-solid fa-clipboard-user',
    desc: 'An intelligent automated attendance management system designed to streamline attendance recording, student identification, and reporting using software engineering and data management tools.',
    features: [
      'Automated student attendance tracking & log generation',
      'Secure administrative panel and user interface',
      'Efficient backend database record management',
      'Designed for scalable academic & institutional deployment'
    ],
    techStack: ['Python', 'PHP', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com'
  },
  academic: {
    id: 'academic',
    title: 'Academic Programming Projects',
    badge: 'BIT Academic Work',
    bannerClass: 'banner-rag',
    iconClass: 'fa-solid fa-graduation-cap',
    desc: 'A comprehensive collection of software applications, algorithms, and practical projects developed during Bachelor of Science in IT studies at the Institute of Finance Management (IFM), Tanzania.',
    features: [
      'Core algorithm implementations and memory management in C',
      'Full-stack web applications developed with PHP, HTML, CSS & JS',
      'Automation scripts and data utilities written in Python',
      'Version control and collaborative repository management on GitHub'
    ],
    techStack: ['C Programming', 'Python', 'PHP', 'JavaScript', 'Git & GitHub'],
    githubUrl: 'https://github.com'
  }
};
