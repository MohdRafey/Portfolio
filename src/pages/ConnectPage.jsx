// src/pages/ConnectPage.jsx
import React, { useState } from 'react';

export default function ConnectPage({ onNavigate, isLight = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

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
      {/* Back button */}
      <div className="w-full flex justify-start items-center mb-8">
        <button 
          onClick={() => onNavigate('home')}
          className={`text-xs font-bold flex items-center gap-1.5 px-4 py-2 rounded-full cursor-pointer shadow-xs transition-all ${
            isLight
              ? 'bg-white/80 hover:bg-white text-[#111633] border border-[#1C2951]/15'
              : 'bg-slate-900/70 hover:bg-slate-800 text-slate-200 border border-white/10'
          }`}
        >
          ← Return to Overview
        </button>
      </div>

      {/* Main Glass Form Card */}
      <div className="w-full max-w-2xl p-8 sm:p-12 ios-glass-panel relative rounded-3xl border border-white/20 shadow-2xl">
        <div className="text-center mb-8">
          <span 
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-3"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--accent-border-fringe)',
              color: 'var(--accent-light)'
            }}
          >
            Get In Touch
          </span>
          <h1 className={`text-3xl sm:text-5xl font-black tracking-tight mb-3 ${isLight ? 'text-[#111633]' : 'text-white'}`}>
            Let's Start a Conversation.
          </h1>
          <p className={`text-sm sm:text-base max-w-md mx-auto leading-relaxed ${isLight ? 'text-[#525875]' : 'text-slate-300'}`}>
            Whether you have an upcoming project, an engineering inquiry, or just want to connect — feel free to drop a message below.
          </p>
        </div>

        {status === 'sent' ? (
          <div className="p-8 text-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 animate-fadeIn">
            <div className="text-3xl mb-2">✨</div>
            <h3 className="text-lg font-bold mb-1">Message Sent!</h3>
            <p className="text-xs text-slate-300 mb-6">Thanks for reaching out. I'll get back to you as soon as possible.</p>
            <button
              onClick={() => setStatus('idle')}
              className="px-6 py-2.5 rounded-full text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
                placeholder="Tell me about your idea, question, or opportunity..."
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
    </div>
  );
}