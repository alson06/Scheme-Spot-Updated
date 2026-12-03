// frontend/src/components/Header.jsx
import React, { useRef } from 'react';

export default function Header({ currentLang, onLanguageChange, onOpenFeedback, onOpenAdminLogin }) {
  const clickCountRef = useRef(0);
  const timerRef = useRef(null);

  const handleLogoClick = () => {
    clickCountRef.current += 1;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 600);

    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      onOpenAdminLogin();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 border-b border-slate-200/90 shadow-xs transition-all">
      {/* Indian National Tricolor Ribbon */}
      <div className="h-1.5 w-full flex">
        <div className="w-1/3 h-full bg-[#FF9933]" />
        <div className="w-1/3 h-full bg-white border-y border-slate-100" />
        <div className="w-1/3 h-full bg-[#138808]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Identity with Flag Emblem & Rotating Navy Chakra */}
        <div 
          onClick={handleLogoClick}
          className="flex items-center gap-3 cursor-pointer select-none group"
          title="Scheme Spot Portal (Triple-click for supervisory view)"
        >
          {/* Official Indian Flag Graphic */}
          <div className="relative flex flex-col justify-between w-10 h-7 rounded shadow-xs overflow-hidden border border-slate-300 bubble-touch">
            <div className="w-full h-1/3 bg-[#FF9933]" />
            <div className="w-full h-1/3 bg-white flex items-center justify-center relative">
              <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 text-[#000080] animate-spin [animation-duration:14s]" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
              </svg>
            </div>
            <div className="w-full h-1/3 bg-[#138808]" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                Scheme Spot
              </span>
              <span className="text-[11px] font-black px-1.5 py-0.5 rounded bg-orange-50 text-[#ea580c] border border-orange-200">
                IN
              </span>
            </div>
            <span className="text-[11px] font-bold text-slate-500 -mt-1 hidden sm:block">
              Civic Welfare & Direct Benefit Transfer Gateway
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Language Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 px-3 py-1.5 rounded-full shadow-2xs bubble-touch hover:border-slate-400">
            <span className="text-sm">🌐</span>
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="bg-transparent text-xs sm:text-sm font-extrabold text-slate-800 outline-none cursor-pointer"
            >
              <option value="en">English</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="ml">മലയാളം (Malayalam)</option>
            </select>
          </div>

          {/* Feedback Button */}
          <button
            type="button"
            onClick={onOpenFeedback}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 px-3.5 py-1.5 rounded-full shadow-2xs bubble-touch"
          >
            💬 Feedback
          </button>
        </div>
      </div>
    </header>
  );
}