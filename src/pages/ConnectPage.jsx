// src/pages/ConnectPage.jsx
import React, { useState } from 'react';

// Import your local SVGs from src/assets
import geminiIcon from '../assets/gemini.svg';
import jsIcon from '../assets/javascript.svg';
import reactDark from '../assets/react_dark.svg';
import reactLight from '../assets/react_light.svg';
import resendBlack from '../assets/resend-icon-black.svg';
import resendWhite from '../assets/resend-icon-white.svg';
import vercelIcon from '../assets/vercel.svg';
import vercelDark from '../assets/vercel_dark.svg';
import viteIcon from '../assets/vite.svg';
import webglIcon from '../assets/webgl.svg';
import webglDark from '../assets/webgl_dark.svg';

const directChannels = [
  {
    id: 'email',
    label: 'Email Directly',
    value: 'mohdrafey2207@gmail.com',
    href: 'mailto:mohdrafey2207@gmail.com',
    icon: (
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="mailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EA4335" />
            <stop offset="100%" stopColor="#FBBC05" />
          </linearGradient>
        </defs>
        <rect x="2" y="4" width="20" height="16" rx="3" stroke="url(#mailGradient)" strokeWidth="2" />
        <path d="M2.5 5.5L12 13L21.5 5.5" stroke="url(#mailGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Mohd Rafey',
    href: 'https://www.linkedin.com/in/mohd-rafey-a1727b190/',
    isExternal: true,
    icon: (
      <svg className="w-4 h-4 fill-[#0A66C2] shrink-0" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    )
  },
  {
    id: 'github',
    label: 'GitHub',
    value: '@mohdrafey',
    href: 'https://github.com/mohdrafey',
    isExternal: true,
    icon: (
      <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    )
  },
  {
    id: 'resume',
    label: 'Download Resume',
    value: 'PDF Document',
    href: '/resume.pdf',
    download: true,
    icon: (
      <svg className="w-4 h-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  }
];

export default function ConnectPage({ onNavigate, isLight = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Technology items with theme-aware icon selection
  const builtWithStack = [
    {
      name: 'Vite',
      tag: 'Bundler & Core',
      icon: viteIcon
    },
    {
      name: 'React',
      tag: 'Components',
      icon: isLight ? reactLight : reactDark
    },
    {
      name: 'JavaScript',
      tag: 'ES6+ Logic',
      icon: jsIcon
    },
    {
      name: 'Gemini',
      tag: 'AI Partner',
      icon: geminiIcon
    },
    {
      name: 'Vercel',
      tag: 'Edge Cloud',
      icon: isLight ? vercelIcon : vercelDark
    },
    {
      name: 'Resend',
      tag: 'Email API',
      icon: isLight ? resendBlack : resendWhite
    },
    {
      name: 'WebGL',
      tag: 'Shaders',
      icon: isLight ? webglIcon : webglDark
    }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('sent');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(data.error || 'Failed to send message.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again or reach out directly.');
    }
  };

  return (
    <div className="w-full flex flex-col items-center animate-fadeIn py-4">
      {/* 1. CENTERED TOP PILL */}
      <div className="w-full flex justify-center items-center mb-8">
        <button 
          onClick={() => onNavigate('home')}
          className={`text-xs font-bold flex items-center gap-1.5 px-5 py-2.5 rounded-full cursor-pointer shadow-xs transition-all hover:scale-105 ${
            isLight
              ? 'bg-white/80 hover:bg-white text-[#111633] border border-[#1C2951]/15'
              : 'bg-slate-900/70 hover:bg-slate-800 text-slate-200 border border-white/10'
          }`}
        >
          ← Return to Overview
        </button>
      </div>

      {/* 2. CARD 1: DIRECT CHANNELS & PROFILES */}
      <section className="w-full max-w-5xl mb-8">
        <div className="ios-glass-panel p-8 sm:p-10 rounded-3xl border border-white/20 shadow-2xl relative overflow-hidden">
          <div className="text-center mb-8">
            <span 
              className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-2"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--accent-border-fringe)',
                color: 'var(--accent-light)'
              }}
            >
              Direct Reach
            </span>
            <h2 className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? 'text-[#111633]' : 'text-white'}`}>
              Connect Across Platforms
            </h2>
            <p className={`text-xs sm:text-sm mt-2 max-w-lg mx-auto ${isLight ? 'text-[#525875]' : 'text-slate-300'}`}>
              Reach out directly through social channels, grab a copy of my curriculum vitae, or send an email.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {directChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.isExternal ? '_blank' : undefined}
                rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                download={channel.download}
                className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between group no-underline ${
                  isLight
                    ? 'bg-white/50 hover:bg-white/80 border-[#1C2951]/10 hover:border-[#1C2951]/25 hover:scale-[1.02]'
                    : 'bg-slate-900/40 hover:bg-slate-800/60 border-white/10 hover:border-white/25 hover:scale-[1.02]'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                    isLight 
                      ? 'text-[#111633] bg-black/5 border border-black/5' 
                      : 'text-slate-200 bg-white/10 border border-white/10'
                  }`}>
                    {channel.icon}
                  </div>
                  <span className={`text-[11px] font-bold opacity-70 group-hover:opacity-100 transition-opacity ${
                    isLight ? 'text-[#111633]' : 'text-white'
                  }`}>
                    ↗
                  </span>
                </div>

                <div>
                  <h3 className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-[#111633]' : 'text-white'}`}>
                    {channel.label}
                  </h3>
                  <p className={`text-xs truncate ${isLight ? 'text-[#525875]' : 'text-slate-400'}`}>
                    {channel.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CARD 2: DIRECT INBOX MESSAGE FORM */}
      <section className="w-full max-w-5xl mb-8">
        <div className="ios-glass-panel p-8 sm:p-12 rounded-3xl border border-white/20 shadow-2xl relative overflow-hidden">
          <div className="text-center mb-8">
            <span 
              className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-2"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--accent-border-fringe)',
                color: 'var(--accent-light)'
              }}
            >
              Direct Message
            </span>
            <h2 className={`text-2xl sm:text-4xl font-black tracking-tight mb-2 ${isLight ? 'text-[#111633]' : 'text-white'}`}>
              Send an Instant Note
            </h2>
            <p className={`text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${isLight ? 'text-[#525875]' : 'text-slate-300'}`}>
              Leave your inquiry, idea, or scope below. The form delivers directly to my primary inbox.
            </p>
          </div>

          {status === 'sent' ? (
            <div className="p-8 text-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 animate-fadeIn">
              <div className="text-3xl mb-2">✨</div>
              <h3 className="text-lg font-bold mb-1">Message Dispatched!</h3>
              <p className="text-xs text-slate-300 mb-6">Thanks for reaching out. I'll get back to you shortly.</p>
              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-2.5 rounded-full text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-w-3xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isLight ? 'text-[#111633]' : 'text-slate-300'}`}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="What's your name?"
                    className={`w-full px-4 py-3 rounded-xl text-sm transition-all outline-none border ${
                      isLight 
                        ? 'bg-white/70 border-[#1C2951]/15 text-[#111633] focus:border-indigo-500' 
                        : 'bg-slate-900/60 border-white/15 text-white focus:border-indigo-400'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isLight ? 'text-[#111633]' : 'text-slate-300'}`}>
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Where should I reply?"
                    className={`w-full px-4 py-3 rounded-xl text-sm transition-all outline-none border ${
                      isLight 
                        ? 'bg-white/70 border-[#1C2951]/15 text-[#111633] focus:border-indigo-500' 
                        : 'bg-slate-900/60 border-white/15 text-white focus:border-indigo-400'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isLight ? 'text-[#111633]' : 'text-slate-300'}`}>
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className={`w-full px-4 py-3 rounded-xl text-sm transition-all outline-none border ${
                    isLight 
                      ? 'bg-white/70 border-[#1C2951]/15 text-[#111633] focus:border-indigo-500' 
                      : 'bg-slate-900/60 border-white/15 text-white focus:border-indigo-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isLight ? 'text-[#111633]' : 'text-slate-300'}`}>
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, query, or idea..."
                  className={`w-full px-4 py-3 rounded-xl text-sm transition-all outline-none border resize-none ${
                    isLight 
                      ? 'bg-white/70 border-[#1C2951]/15 text-[#111633] focus:border-indigo-500' 
                      : 'bg-slate-900/60 border-white/15 text-white focus:border-indigo-400'
                  }`}
                />
              </div>

              {status === 'error' && (
                <p className="text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-center">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3.5 mt-2 rounded-full font-bold text-sm text-white shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                style={{ backgroundColor: 'var(--accent-primary, #6366f1)' }}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 4. CARD 3: WEBSITE STACK & TOOLS (Using imported SVGs) */}
      <section className="w-full max-w-5xl mb-6">
        <div className="ios-glass-panel p-8 sm:p-10 rounded-3xl border border-white/20 text-center relative overflow-hidden">
          <span 
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-2"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--accent-border-fringe)',
              color: 'var(--accent-light)'
            }}
          >
            Engineering Foundation
          </span>

          <h2 className={`text-xl sm:text-2xl font-black tracking-tight mb-2 ${isLight ? 'text-[#111633]' : 'text-white'}`}>
            Built With Modern Web Standards
          </h2>

          <p className={`text-xs sm:text-sm max-w-xl mx-auto mb-8 font-normal ${isLight ? 'text-[#525875]' : 'text-slate-300'}`}>
            A look under the hood. This digital space is developed with reactive state pipelines, GPU shader refractions, and serverless communications.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {builtWithStack.map((tech) => (
              <div 
                key={tech.name}
                className={`p-4 rounded-2xl border transition-all duration-300 hover:scale-[1.04] flex flex-col items-center justify-center group ${
                  isLight 
                    ? 'bg-white/40 hover:bg-white/70 border-[#1C2951]/10 shadow-xs' 
                    : 'bg-white/5 hover:bg-white/10 border-white/10 shadow-sm'
                }`}
              >
                <div className="w-9 h-9 mb-2.5 flex items-center justify-center transition-transform group-hover:scale-110">
                  <img 
                    src={tech.icon} 
                    alt={`${tech.name} icon`} 
                    className={`object-contain transition-transform ${
      tech.name === 'WebGL' ? 'w-20 h-20 scale-110' : 'w-7 h-7'
    }`}
                  />
                </div>
                <span className={`text-xs font-black mb-0.5 ${isLight ? 'text-[#111633]' : 'text-white'}`}>
                  {tech.name}
                </span>
                <span className={`text-[10px] font-medium text-center leading-tight ${isLight ? 'text-[#525875]' : 'text-slate-400'}`}>
                  {tech.tag}
                </span>
              </div>
            ))}
          </div>

          <div className={`mt-8 pt-6 border-t text-xs font-medium ${isLight ? 'border-[#1C2951]/10 text-[#525875]' : 'border-white/5 text-slate-500'}`}>
            © 2026 Mohd Rafey.
          </div>
        </div>
      </section>

    </div>
  );
}