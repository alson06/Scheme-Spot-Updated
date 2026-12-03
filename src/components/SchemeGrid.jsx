// frontend/src/components/SchemeGrid.jsx
import React, { useState } from 'react';
import SchemeDetailsModal from './SchemeDetailsModal';

export default function SchemeGrid({
  schemes,
  bookmarkedIds,
  onToggleBookmark,
  t,
  currentLang
}) {
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  const totalPages = Math.ceil(schemes.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const displayedSchemes = schemes.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (p) => {
    setCurrentPage(p);
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  if (schemes.length === 0) {
    return (
      <div className="text-center py-16 glass-card rounded-2xl border border-slate-200 p-8 shadow-xs">
        <h3 className="text-lg font-extrabold text-slate-900">{t.noSchemesTitle}</h3>
        <p className="text-sm font-medium text-slate-600 mt-1">{t.noSchemesSub}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 px-1">
        <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <span>{t.availableSchemes}</span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 font-black border border-blue-200">
            {schemes.length}
          </span>
        </h2>
      </div>

      {/* High-Contrast Crisp Scheme Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedSchemes.map((scheme) => {
          const isSaved = bookmarkedIds.includes(scheme.id);
          const isCentral = scheme.level === 'Central';

          return (
            <div
              key={scheme.id}
              className={`glass-card bubble-touch rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden transition-all ${
                scheme.isAutoMatched
                  ? 'border-2 border-[#138808] ring-4 ring-emerald-50 shadow-md'
                  : 'hover:border-slate-300'
              }`}
            >
              {/* Distinct Top Tricolor Gradient Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF9933] via-blue-600 to-[#138808]" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-3 pt-1">
                  <span className={`text-[11px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-md ${
                    isCentral
                      ? 'bg-amber-50 text-[#c2410c] border border-amber-200'
                      : 'bg-emerald-50 text-[#15803d] border border-emerald-200'
                  }`}>
                    {scheme.level} • {scheme.displayState || scheme.state}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {scheme.isAutoMatched && (
                      <span className="text-[10px] font-black tracking-wide bg-[#138808] text-white px-2 py-0.5 rounded-full shadow-2xs">
                        {t.matchedBadge}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(scheme.id)}
                      className={`text-xl transition-transform active:scale-125 ${
                        isSaved ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'
                      }`}
                      title={isSaved ? "Remove Bookmark" : "Save Scheme"}
                    >
                      {isSaved ? '⭐' : '☆'}
                    </button>
                  </div>
                </div>

                <h3 className="font-extrabold text-slate-900 text-base leading-snug mb-1 line-clamp-2">
                  {scheme.title}
                </h3>
                <p className="text-xs text-blue-700 font-bold mb-2 flex items-center gap-1">
                  🏛️ <span className="truncate">{scheme.ministry}</span>
                </p>
                <p className="text-xs text-slate-700 font-medium line-clamp-3 mb-3 leading-relaxed">
                  {scheme.summary}
                </p>
                
                {/* Benefits Banner */}
                <div className="p-3 bg-slate-50/90 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium mb-4">
                  <span className="font-extrabold text-slate-900">{t.benefitPrefix}</span> {scheme.benefits}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedScheme(scheme)}
                  className="bubble-touch flex-1 text-center py-2 text-xs font-bold text-slate-800 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 shadow-2xs"
                >
                  {t.viewDetails}
                </button>
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bubble-touch py-2 px-3.5 text-center text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs"
                >
                  {t.applyOfficial}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="bubble-touch px-4 py-2 text-xs font-extrabold rounded-lg border border-slate-300 bg-white text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.prevBtn}
          </button>
          <span className="text-xs font-extrabold text-slate-800 px-3">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="bubble-touch px-4 py-2 text-xs font-extrabold rounded-lg border border-slate-300 bg-white text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.nextBtn}
          </button>
        </div>
      )}

      {selectedScheme && (
        <SchemeDetailsModal
          scheme={selectedScheme}
          currentLang={currentLang}
          onClose={() => setSelectedScheme(null)}
        />
      )}
    </div>
  );
}