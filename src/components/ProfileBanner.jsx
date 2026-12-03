// frontend/src/components/ProfileBanner.jsx
import React from 'react';
import { DB } from '../services/db';

export default function ProfileBanner({ profile, onOpenModal, onProfileCleared, t }) {
  const handleReset = () => {
    if (window.confirm('Reset your profile matching preferences?')) {
      DB.clearProfile();
      onProfileCleared();
    }
  };

  if (!profile) {
    return (
      <div className="mb-8 p-5 glass-panel border border-orange-200/60 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs relative overflow-hidden">
        {/* Subtle decorative left saffron badge accent */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF9933]" />

        <div className="flex items-center gap-3.5 text-center sm:text-left">
          <span className="text-2xl p-2.5 bg-gradient-to-br from-orange-100 to-amber-50 rounded-xl shadow-xs border border-orange-100">
            🎯
          </span>
          <div>
            <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
              {t.profilePromptTitle}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {t.profilePromptSubtitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenModal}
          className="bubble-touch whitespace-nowrap px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 rounded-xl shadow-xs"
        >
          {t.personalizeBtn}
        </button>
      </div>
    );
  }

  return (
    <div className="mb-8 p-4 glass-panel border border-emerald-300/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#138808]" />

      <div className="flex items-center gap-3">
        <span className="text-[10px] font-black uppercase tracking-wider bg-[#138808] text-white px-2.5 py-1 rounded-md">
          {t.matchActive}
        </span>
        <span className="text-xs sm:text-sm font-bold text-emerald-950">
          {profile.age} yrs • {profile.occupation} • {profile.caste} • Up to ₹{(profile.income / 100000).toFixed(1)}L
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenModal}
          className="bubble-touch px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
        >
          {t.changeDetails}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="bubble-touch px-3 py-1.5 text-xs font-bold text-rose-600 bg-white border border-rose-200 rounded-lg hover:bg-rose-50"
        >
          {t.reset}
        </button>
      </div>
    </div>
  );
} 