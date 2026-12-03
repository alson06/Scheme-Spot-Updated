import React, { useState, useEffect } from 'react';
import { DB } from '../services/db';

export default function ProfileModal({ isOpen, onClose, onProfileUpdated, t }) {
  const [age, setAge] = useState(20);
  const [occupation, setOccupation] = useState('Students');
  const [caste, setCaste] = useState('General');
  const [income, setIncome] = useState(200000);

  useEffect(() => {
    if (isOpen) {
      const saved = DB.getSavedProfile();
      if (saved) {
        setAge(saved.age || 20);
        setOccupation(saved.occupation || 'Students');
        setCaste(saved.caste || 'General');
        setIncome(saved.income || 200000);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const profileData = {
      age: Number(age),
      occupation,
      caste,
      income: Number(income)
    };
    DB.saveProfile(profileData);
    onProfileUpdated();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-2xl font-bold leading-none"
        >
          &times;
        </button>

        <div className="mb-4">
          <h2 className="text-xl font-bold text-slate-900">{t.profileModalTitle}</h2>
          <p className="text-xs text-slate-500 mt-1">{t.profileModalSub}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.lblAge}</label>
            <input
              type="number"
              min="1"
              max="100"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.lblOccupation}</label>
            <select
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="Students">Student / Higher Education</option>
              <option value="Women">Woman Head of Household</option>
              <option value="Farmers">Farmer / Agri-Worker</option>
              <option value="Entrepreneurs">Self-Employed / MSME Founder</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.lblCaste}</label>
            <select
              value={caste}
              onChange={(e) => setCaste(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="General">General Category</option>
              <option value="OBC">OBC (Other Backward Class)</option>
              <option value="SC">SC (Scheduled Caste)</option>
              <option value="ST">ST (Scheduled Tribe)</option>
              <option value="Minority">Minority Community</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.lblIncome} (₹)</label>
            <input
              type="number"
              min="0"
              step="5000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-md transition-all"
          >
            {t.saveProfileBtn}
          </button>
        </form>
      </div>
    </div>
  );
}