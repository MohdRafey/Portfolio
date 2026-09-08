// src/components/DynamicNavbar.jsx
import React from 'react';
import { navigationConfig } from '../config/navigationConfig';
import LiquidDropletButton from './LiquidDropletButton';
import IridescentButton from './IridescentButton';

export default function DynamicNavbar({
  activePage,
  onNavigate,
  onScrollTo,
  isLight,
  scrollProgress,
}) {
  const currentNav = navigationConfig[activePage] || navigationConfig.home;

  const handleAction = (item) => {
    if (item.type === 'navigate') {
      onNavigate(item.target);
    } else if (item.type === 'scroll') {
      onScrollTo(item.target);
    } else if (item.type === 'external') {
      window.open(item.target, '_blank', 'noopener,noreferrer');
    }
  };

  const navPaddingTop = (1 - scrollProgress) * 20;
  const navPaddingX = (1 - scrollProgress) * 20;
  const currentRadius = Math.round((1 - scrollProgress) * 36);
  const navRadius = `${currentRadius}px`;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 w-full flex justify-center pointer-events-none"
      style={{
        paddingTop: `${navPaddingTop}px`,
        paddingLeft: `${navPaddingX}px`,
        paddingRight: `${navPaddingX}px`,
      }}
    >
      <header
        className={`ios-glass-nav-fluid pointer-events-auto flex items-center justify-between transition-all duration-300 ${
          scrollProgress >= 0.98 ? 'is-docked' : ''
        }`}
        style={{
          width: '100%',
          maxWidth:
            scrollProgress >= 0.98
              ? '100%'
              : `${1024 + scrollProgress * (typeof window !== 'undefined' && window.innerWidth > 1024 ? window.innerWidth - 1024 : 0)}px`,
          borderRadius: scrollProgress >= 0.98 ? '0px' : navRadius,
          paddingTop: `${14 - scrollProgress * 2}px`,
          paddingBottom: `${14 - scrollProgress * 2}px`,
          paddingLeft: `${24 + scrollProgress * 16}px`,
          paddingRight: `${24 + scrollProgress * 16}px`,
        }}
      >
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => onNavigate(currentNav.brandTarget || 'home')}
            className="flex items-center gap-3 text-left group cursor-pointer bg-transparent border-none p-0"
          >
            <span
              className={`font-black text-lg sm:text-xl tracking-tight block leading-none transition-transform group-hover:scale-[1.02] ${
                isLight ? 'text-[#111633]' : 'text-white'
              }`}
            >
              Mohd Rafey
            </span>
          </button>

          {/* Dynamic Page-Specific Links */}
          <nav className="hidden sm:flex items-center gap-6 text-sm font-semibold">
            {currentNav.links.map((link) => (
              <button
                key={link.label}
                onClick={() => handleAction(link)}
                className={`transition-colors cursor-pointer bg-transparent border-none p-0 ${
                  isLight
                    ? 'text-[#525875] hover:text-[#111633]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Dynamic Action CTA Button */}
          {currentNav.cta && (
            <div>
              {isLight ? (
                <LiquidDropletButton
                  isLight={true}
                  enableRandomDrops={false}
                  onClick={() => handleAction(currentNav.cta)}
                  className="hover:scale-105"
                >
                  <div className="px-5 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 text-[#111633]">
                    <span>{currentNav.cta.label}</span>
                  </div>
                </LiquidDropletButton>
              ) : (
                <IridescentButton
                  onClick={() => handleAction(currentNav.cta)}
                  className="hover:scale-105 transition-transform"
                >
                  <div className="px-5 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 text-white">
                    <span>{currentNav.cta.label}</span>
                  </div>
                </IridescentButton>
              )}
            </div>
          )}
        </div>
      </header>
    </div>
  );
}