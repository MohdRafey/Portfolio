// src/App.jsx
import React, { useState, useEffect } from 'react';
import AmbientBackground from './components/AmbientBackground';
import RefractionFilter from './components/RefractionFilter';
import PillSelector from './components/PillSelector';
import DynamicNavbar from './components/DynamicNavbar';
import HomePage from './pages/HomePage';
import ResumePage from './pages/ResumePage';
import Studio3DPage from './pages/Studio3DPage';
import ConnectPage from './pages/ConnectPage';

const themeOptions = [
  {
    id: 'shockwave',
    label: 'Dark',
    icon: '🌙',
    activeClass: 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-100'
  },
  {
    id: 'light',
    label: 'Light',
    icon: '✨',
    activeClass: 'bg-[#1C2951] text-white shadow-lg shadow-indigo-950/30 scale-100'
  }
];

const VALID_PAGES = ['home', 'resume', '3d-designs', 'cloud', 'automation', 'ai-prototypes', 'connect'];
// Robust Hash Reader: Cleans out '#', '/', and whitespace
const getPageFromHash = () => {
  if (typeof window === 'undefined') return 'home';
  const cleanHash = window.location.hash.replace(/^[#/]+/, '').trim();
  return VALID_PAGES.includes(cleanHash) ? cleanHash : 'home';
};

function DomainStubPage({ title, badge, description, onNavigate, isLight }) {
  return (
    <div className="w-full flex flex-col items-center animate-fadeIn py-6">
      <div className="w-full ios-glass-panel p-8 sm:p-14 text-center rounded-3xl border border-white/20">
        <h1 className={`text-3xl sm:text-5xl font-black mb-4 tracking-tight ${isLight ? 'text-[#111633]' : 'text-white'}`}>
          {title}
        </h1>
        <p className={`text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8 ${isLight ? 'text-[#525875]' : 'text-slate-300'}`}>
          {description}
        </p>
        <button
          onClick={() => onNavigate('home')}
          className="px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all"
        >
          ← Return to Overview
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);

  const [interactiveMode, setInteractiveMode] = useState(() => {
    if (typeof document !== 'undefined') {
      const domTheme = document.documentElement.getAttribute('data-theme');
      if (domTheme) return domTheme;
    }
    const savedTheme = localStorage.getItem('site-theme');
    return savedTheme || 'light';
  });

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isLight = interactiveMode === 'light';

  // Listen for browser Back / Forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const target = getPageFromHash();
      setActivePage(target);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', interactiveMode);
    localStorage.setItem('site-theme', interactiveMode);
  }, [interactiveMode]);

  const handleModeChange = (newMode) => {
    if (newMode === interactiveMode || isTransitioning) return;
    const isCrossingThemeBoundary = (interactiveMode === 'light') !== (newMode === 'light');

    if (isCrossingThemeBoundary) {
      setIsTransitioning(true);
      setTimeout(() => setInteractiveMode(newMode), 250);
      setTimeout(() => setIsTransitioning(false), 550);
    } else {
      setInteractiveMode(newMode);
    }
  };

useEffect(() => {
    let ticking = false;
    const MAX_SCROLL_DISTANCE = 140;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // If on mobile view (< 768px), keep scrollProgress locked at 1 (fully expanded)
          const isMobile = window.innerWidth < 768;
          if (isMobile) {
            setScrollProgress(1);
          } else {
            const currentY = window.scrollY;
            setScrollProgress(Math.min(1, Math.max(0, currentY / MAX_SCROLL_DISTANCE)));
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll); // Check whenever screen resizes
    handleScroll(); // Check immediately on initial mount

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Bulletproof navigation: updates state FIRST, updates hash WITHOUT reload, resets scroll
  const navigateTo = (page) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const scrollToSection = (sectionId) => {
    if (activePage !== 'home') {
      setActivePage('home');
      window.location.hash = '';
      setTimeout(() => {
        if (sectionId === 'top' || sectionId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      if (sectionId === 'top' || sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div
      data-theme={interactiveMode}
      className={`min-h-screen w-full relative selection:bg-brand-accent selection:text-white flex flex-col items-center transition-colors duration-500 ${
        isLight ? 'text-[#111633]' : 'text-slate-100'
      }`}
    >
      <div
        className={`fixed inset-0 z-[100] bg-[#07090e] pointer-events-none transition-opacity duration-300 ease-in-out ${
          isTransitioning ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <RefractionFilter />
      <AmbientBackground mode={interactiveMode} />

      {/* Floating Theme Switcher */}
      <div className="fixed bottom-6 right-6 z-50 hidden md:block">
        <PillSelector
          items={themeOptions}
          activeId={interactiveMode}
          onChange={handleModeChange}
          isLight={isLight}
          className="shadow-2xl"
        />
      </div>

      {/* Dynamic Navbar */}
      <DynamicNavbar
        activePage={activePage}
        onNavigate={navigateTo}
        onScrollTo={scrollToSection}
        isLight={isLight}
        scrollProgress={scrollProgress}
      />

      <div className="h-24 w-full" />

      {/* Main Content Router */}
      <main className="relative z-10 w-full flex flex-col items-center pb-24">
        {activePage === 'home' && (
          <div className="w-full max-w-5xl px-4 sm:px-6 py-6">
            <HomePage onNavigate={navigateTo} scrollToSection={scrollToSection} isLight={isLight} />
          </div>
        )}

        {activePage === 'resume' && (
          <div className="w-full">
            <ResumePage onNavigate={navigateTo} isLight={isLight} />
          </div>
        )}

        {/* 3D STUDIO PAGE */}
        {activePage === '3d-designs' && (
          <div className="w-full max-w-5xl px-4 sm:px-6 py-6">
            <Studio3DPage onNavigate={navigateTo} isLight={isLight} />
          </div>
        )}

        {activePage === 'cloud' && (
          <div className="w-full max-w-5xl px-4 sm:px-6 py-6">
            <DomainStubPage
              title="Cloud & Infrastructure"
              badge="Cloud Computing Major"
              description="Scalable backend deployments, containerized architectures, telemetry pipelines, and cloud security."
              onNavigate={navigateTo}
              isLight={isLight}
            />
          </div>
        )}

        {activePage === 'automation' && (
          <div className="w-full max-w-5xl px-4 sm:px-6 py-6">
            <DomainStubPage
              title="Industrial Automation"
              badge="Senior Engineer"
              description="Mission-critical telemetry tools, shift management systems, and real-time plant dashboards for JSW & AM/NS."
              onNavigate={navigateTo}
              isLight={isLight}
            />
          </div>
        )}

        {activePage === 'ai-prototypes' && (
          <div className="w-full max-w-5xl px-4 sm:px-6 py-6">
            <DomainStubPage
              title="AI & Generative Workflows"
              badge="Applied AI Labs"
              description="Autonomous agent pipelines, procedural asset tools, algorithmic visualizers, and stateful experiments."
              onNavigate={navigateTo}
              isLight={isLight}
            />
          </div>
        )}

        {activePage === 'connect' && (
          <div className="w-full max-w-5xl px-4 sm:px-6 py-6">
            <ConnectPage onNavigate={navigateTo} isLight={isLight} />
         </div>
        )}

        {/* Global Footer */}
        <footer id="contact" className="w-full max-w-5xl px-4 sm:px-6 mt-10 scroll-mt-28">
          <div className="text-center p-8 sm:p-12 ios-glass-panel relative overflow-hidden">
            <h2 className={`text-2xl sm:text-4xl font-black mb-3 tracking-tight ${isLight ? 'text-[#111633]' : 'text-white'}`}>
              Let's Build Something.
            </h2>
            <p className={`mb-8 text-sm sm:text-base max-w-lg mx-auto font-normal leading-relaxed ${isLight ? 'text-[#525875]' : 'text-slate-400'}`}>
              Open for technical collaboration, software architecture discussions, and industrial telemetry consulting.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap mb-10">
              <a
                href="mailto:mohdrafey2207@gmail.com"
                className="font-bold text-sm text-white px-6 py-3.5 rounded-full inline-flex items-center gap-2.5 shadow-lg no-underline"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                mohdrafey2207@gmail.com
              </a>
            </div>
            <div className={`pt-6 border-t text-xs font-medium ${isLight ? 'border-[#1C2951]/10 text-[#525875]' : 'border-white/5 text-slate-500'}`}>
              © 2026 Mohd Rafey. Crafted with React, Tailwind CSS &amp; Vite.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}