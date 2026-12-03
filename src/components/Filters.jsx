// frontend/src/components/Filters.jsx
import React from 'react';
import { MasterSchemesDB } from '../data/schemesData';

export default function Filters({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  selectedState,
  onStateChange,
  savedCount,
  currentLang,
  t
}) {
  const statesEn = MasterSchemesDB.getStates('en');
  const statesActive = MasterSchemesDB.getStates(currentLang);

  const categories = [
    { id: 'All', label: t.catAll },
    { id: 'Students', label: t.catStudents },
    { id: 'Women', label: t.catWomen },
    { id: 'Farmers', label: t.catFarmers },
    { id: 'Entrepreneurs', label: t.catBiz },
    { id: 'Saved', label: `${t.catSaved} (${savedCount})` }
  ];

  return (
    <div className="space-y-6 mb-8">
      {/* Glossy Search Box with Center Chakra Motif */}
      <div className="max-w-2xl mx-auto relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg">🔍</span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full pl-12 pr-12 py-3.5 glass-panel rounded-2xl text-sm sm:text-base text-slate-900 placeholder-slate-400 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#FF9933] focus:border-transparent transition-all shadow-sm group-hover:shadow-md"
        />
        {/* Ashoka Chakra Accent in Search */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 group-focus-within:opacity-80 transition-opacity">
          <svg viewBox="0 0 100 100" className="w-5 h-5 text-[#000080]" fill="none" stroke="currentColor" strokeWidth="6">
            <circle cx="50" cy="50" r="44" />
            <circle cx="50" cy="50" r="10" fill="currentColor" />
            <line x1="50" y1="50" x2="50" y2="6" strokeWidth="4" />
            <line x1="50" y1="50" x2="94" y2="50" strokeWidth="4" />
            <line x1="50" y1="50" x2="50" y2="94" strokeWidth="4" />
            <line x1="50" y1="50" x2="6" y2="50" strokeWidth="4" />
          </svg>
        </div>
      </div>

      {/* Filter Row: Category Chips + State Select */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Glossy Bubble Category Chips */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 w-full lg:w-auto">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const isSaved = cat.id === 'Saved';

            let activeStyle = "bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md border-transparent";
            if (isSaved) {
              activeStyle = "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md border-transparent";
            }

            let inactiveStyle = "glass-card text-slate-700 hover:bg-white border-slate-200/80";
            if (isSaved) {
              inactiveStyle = "bg-amber-50/80 text-amber-800 border-amber-200 hover:bg-amber-100/70";
            }

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`bubble-touch px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                  isActive ? activeStyle : inactiveStyle
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* State / UT Selector with Saffron Accent */}
        <div className="w-full sm:w-auto flex justify-end">
          <select
            value={selectedState}
            onChange={(e) => onStateChange(e.target.value)}
            className="bubble-touch w-full sm:w-64 px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 glass-panel rounded-xl outline-none focus:ring-2 focus:ring-[#138808] cursor-pointer"
          >
            <option value="">{t.allStates}</option>
            <optgroup label={currentLang === 'ta' ? 'மாநிலங்கள்' : (currentLang === 'hi' ? 'राज्य' : (currentLang === 'ml' ? 'സംസ്ഥാനങ്ങൾ' : 'States'))}>
              {statesEn.slice(0, 28).map((stEn, idx) => (
                <option key={stEn} value={stEn}>
                  {statesActive[idx]}
                </option>
              ))}
            </optgroup>
            <optgroup label={currentLang === 'ta' ? 'யூனியன் பிரதேசங்கள்' : (currentLang === 'hi' ? 'केंद्र शासित प्रदेश' : (currentLang === 'ml' ? 'കേന്ദ്രഭരണ പ്രദേശങ്ങൾ' : 'Union Territories'))}>
              {statesEn.slice(28).map((stEn, idx) => (
                <option key={stEn} value={stEn}>
                  {statesActive[28 + idx]}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>
    </div>
  );
}