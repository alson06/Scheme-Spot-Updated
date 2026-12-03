import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Filters from './components/Filters';
import SchemeGrid from './components/SchemeGrid';
import ProfileBanner from './components/ProfileBanner';
import ProfileModal from './components/ProfileModal';
import FeedbackModal from './components/FeedbackModal';
import SpotAI from './components/SpotAI';
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboard from './components/AdminDashboard';
import SchemeDetailsModal from './components/SchemeDetailsModal';

import { I18N } from './data/translations';
import { MasterSchemesDB } from './data/schemesData';
import { DB } from './services/db';

export default function App() {
  const [currentLang, setCurrentLang] = useState(() => localStorage.getItem('ss_language') || 'en');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedState, setSelectedState] = useState('');
  const [bookmarkedIds, setBookmarkedIds] = useState(() => {
    return JSON.parse(localStorage.getItem('ss_bookmarked_schemes') || '[]');
  });

  const [userProfile, setUserProfile] = useState(() => DB.getSavedProfile());
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [activeDetailsScheme, setActiveDetailsScheme] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    DB.recordVisit();

    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsAdminLoginOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLanguageChange = (lang) => {
    setCurrentLang(lang);
    localStorage.setItem('ss_language', lang);
  };

  const handleToggleBookmark = (schemeId) => {
    let updated;
    if (bookmarkedIds.includes(schemeId)) {
      updated = bookmarkedIds.filter(id => id !== schemeId);
    } else {
      updated = [...bookmarkedIds, schemeId];
    }
    setBookmarkedIds(updated);
    localStorage.setItem('ss_bookmarked_schemes', JSON.stringify(updated));
  };

const allSchemes = useMemo(() => {
    const rawCustom = JSON.parse(localStorage.getItem('ss_custom_schemes') || '[]');
    const deleted = JSON.parse(localStorage.getItem('ss_deleted_schemes') || '[]');

    // Format custom schemes to match the active language
    const custom = rawCustom.map(item => {
      if (item.translations) {
        const langData = item.translations[currentLang] || item.translations['en'] || {};
        return {
          ...item,
          title: langData.title || item.title,
          summary: langData.summary || item.summary,
          benefits: langData.benefits || item.benefits,
          ministry: langData.ministry || item.ministry
        };
      }
      return item;
    });

    const master = MasterSchemesDB.getAllMasterSchemes(currentLang);
    return [...custom, ...master].filter(s => !deleted.includes(s.id));
  }, [currentLang, refreshTrigger]);

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return allSchemes
      .filter((s) => {
        const matchesQuery = !q ||
          s.title.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.ministry.toLowerCase().includes(q);

        let matchesCat = true;
        if (activeCategory === 'Saved') {
          matchesCat = bookmarkedIds.includes(s.id);
        } else if (activeCategory !== 'All') {
          matchesCat = s.category === activeCategory;
        }

        const matchesState = !selectedState || s.state === selectedState || s.state === 'All India';

        return matchesQuery && matchesCat && matchesState;
      })
      .map((s) => {
        let isAutoMatched = false;
        if (userProfile) {
          const matchCat = s.category === userProfile.occupation || s.category === 'All';
          const matchCaste = s.caste === 'All' || s.caste.includes(userProfile.caste);
          const matchInc = userProfile.income <= s.maxIncome;
          if (matchCat && matchCaste && matchInc) isAutoMatched = true;
        }
        return { ...s, isAutoMatched };
      })
      .sort((a, b) => (b.isAutoMatched ? 1 : 0) - (a.isAutoMatched ? 1 : 0));
  }, [allSchemes, searchQuery, activeCategory, selectedState, bookmarkedIds, userProfile]);

  const t = I18N[currentLang] || I18N.en;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Header
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        onOpenFeedback={() => setIsFeedbackModalOpen(true)}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {isAdminView ? (
          <AdminDashboard
            onReturnToCitizen={() => setIsAdminView(false)}
            allSchemes={allSchemes}
            onRefreshSchemes={() => setRefreshTrigger(prev => prev + 1)}
          />
        ) : (
          <>
            {/* Hero Section */}
            <div className="text-center py-6 mb-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 mb-3">
                {t.heroPill}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
                {t.heroTitle}
              </h1>
              <p className="max-w-2xl mx-auto text-slate-600 text-xs sm:text-sm">
                {t.heroSubtitle}
              </p>
            </div>

            {/* Profile Matching Banner */}
            <ProfileBanner
              profile={userProfile}
              onOpenModal={() => setIsProfileModalOpen(true)}
              onProfileCleared={() => setUserProfile(null)}
              t={t}
            />

            {/* Search & Filters */}
            <Filters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              selectedState={selectedState}
              onStateChange={setSelectedState}
              savedCount={bookmarkedIds.length}
              currentLang={currentLang}
              t={t}
            />

            {/* Schemes Grid */}
            <SchemeGrid
              schemes={filteredSchemes}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
              t={t}
              currentLang={currentLang}
            />
          </>
        )}
      </main>

      {/* Spot AI Assistant Floating Widget */}
      <SpotAI
        allSchemes={allSchemes}
        onOpenSchemeDetails={(scheme) => setActiveDetailsScheme(scheme)}
      />

      {/* Modals */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onProfileUpdated={() => setUserProfile(DB.getSavedProfile())}
        t={t}
      />

      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        schemes={allSchemes}
        t={t}
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={() => setIsAdminView(true)}
      />

      {activeDetailsScheme && (
        <SchemeDetailsModal
          scheme={activeDetailsScheme}
          currentLang={currentLang}
          onClose={() => setActiveDetailsScheme(null)}
        />
      )}

      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <p>{t.footerText}</p>
      </footer>
    </div>
  );
}