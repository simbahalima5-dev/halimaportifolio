import './styles/style.css';

import { NeuralCanvas } from './components/NeuralCanvas';
import { Typewriter } from './components/Typewriter';
import { StatsCounter } from './components/StatsCounter';
import { Navbar } from './components/Navbar';
import { BioTabs } from './components/BioTabs';
import { SkillsFilter } from './components/SkillsFilter';
import { ProjectModal } from './components/ProjectModal';
import { AiPlayground } from './components/AiPlayground';
import { ContactForm } from './components/ContactForm';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Neural Particle Canvas background physics
  new NeuralCanvas('neural-canvas');

  // Initialize Hero Typewriter
  new Typewriter('typewriter', [
    'Intelligent AI Solutions',
    'Web & Software Development',
    'Cybersecurity & Programming',
    'BIT Studies at IFM Tanzania'
  ]);

  // Initialize Hero Statistics animated counter
  new StatsCounter('.stats-grid');

  // Initialize Navbar scroll behavior & mobile menu
  new Navbar();

  // Initialize Biography tabs
  new BioTabs();

  // Initialize Skills filter & real-time live search
  new SkillsFilter();

  // Initialize Project Modal manager
  new ProjectModal();

  // Initialize In-Browser AI Activation visualizer micro-app
  new AiPlayground();

  // Initialize Contact form & Download CV toast handler
  new ContactForm();
});
