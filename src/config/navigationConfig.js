// src/config/navigationConfig.js

export const navigationConfig = {
  // 1. Home Page
  home: {
    links: [
      { label: 'Overview', type: 'scroll', target: 'top' },
      { label: 'About', type: 'scroll', target: 'about' },
      { label: 'Projects', type: 'scroll', target: 'projects' },
      { label: 'Exploration', type: 'scroll', target: 'exploration' },
      { label: 'Contact', type: 'scroll', target: 'contact' },
    ],
    cta: { label: 'Connect', type: 'navigate', target: 'connect' },
  },

  // 2. 3D Studio Page (Zero sub-links, CTA is Connect)
  '3d-designs': {
    links: [],
    cta: { label: 'Connect', type: 'navigate', target: 'connect' },
  },

  // 3. Resume Page (Sub-links for resume sections, CTA is Connect)
  resume: {
    links: [
      { label: 'Experience', type: 'scroll', target: 'experience' },
      { label: 'Skills', type: 'scroll', target: 'skills' },
      { label: 'Education', type: 'scroll', target: 'education' },
    ],
    cta: { label: 'Connect', type: 'navigate', target: 'connect' },
  },

  // 4. Connect Page (Already on connect, so CTA can link to Resume or be hidden)
  connect: {
    links: [],
    cta: { label: 'Home', type: 'navigate', target: 'home' },
  },

  // 5. Future Exploration Pages
  cloud: {
    links: [],
    cta: { label: 'Connect', type: 'navigate', target: 'connect' },
  },

  automation: {
    links: [],
    cta: { label: 'Connect', type: 'navigate', target: 'connect' },
  },

  'ai-prototypes': {
    links: [],
    cta: { label: 'Connect', type: 'navigate', target: 'connect' },
  },
};