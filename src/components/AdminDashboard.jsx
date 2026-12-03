// frontend/src/components/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { DB } from '../services/db';
import { translateClientText } from '../services/translator';
import EditDocsModal from './EditDocsModal';

export default function AdminDashboard({ onReturnToCitizen, allSchemes, onRefreshSchemes }) {
  const [feedbacks, setFeedbacks] = useState([]);
  const [visitors, setVisitors] = useState(142);
  const [editingDocsScheme, setEditingDocsScheme] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState('Central');
  const [stateName, setStateName] = useState('All India');
  const [category, setCategory] = useState('Students');
  const [caste, setCaste] = useState('All');
  const [maxIncome, setMaxIncome] = useState(9999999);
  const [ministry, setMinistry] = useState('');
  const [benefits, setBenefits] = useState('');
  const [summary, setSummary] = useState('');
  const [url, setUrl] = useState('');

  const loadData = () => {
    setFeedbacks(DB.getFeedbacks());
    setVisitors(DB.getVisitorCount());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddScheme = async (e) => {
    e.preventDefault();
    setIsPublishing(true);

    const baseTitle = title.trim();
    const baseSummary = summary.trim();
    const baseBenefits = benefits.trim();
    const baseMinistry = ministry.trim();

    // Auto-translate fields in parallel across Tamil, Hindi, and Malayalam
    const [titleTa, titleHi, titleMl] = await Promise.all([
      translateClientText(baseTitle, 'ta'),
      translateClientText(baseTitle, 'hi'),
      translateClientText(baseTitle, 'ml')
    ]);

    const [summaryTa, summaryHi, summaryMl] = await Promise.all([
      translateClientText(baseSummary, 'ta'),
      translateClientText(baseSummary, 'hi'),
      translateClientText(baseSummary, 'ml')
    ]);

    const [benefitsTa, benefitsHi, benefitsMl] = await Promise.all([
      translateClientText(baseBenefits, 'ta'),
      translateClientText(baseBenefits, 'hi'),
      translateClientText(baseBenefits, 'ml')
    ]);

    const [ministryTa, ministryHi, ministryMl] = await Promise.all([
      translateClientText(baseMinistry, 'ta'),
      translateClientText(baseMinistry, 'hi'),
      translateClientText(baseMinistry, 'ml')
    ]);

    const newScheme = {
      id: "custom_" + Date.now(),
      level,
      state: stateName,
      category,
      caste,
      maxIncome: Number(maxIncome),
      officialUrl: url.trim(),
      
      // Multi-language translations bundle
      translations: {
        en: { title: baseTitle, summary: baseSummary, benefits: baseBenefits, ministry: baseMinistry },
        ta: { title: titleTa, summary: summaryTa, benefits: benefitsTa, ministry: ministryTa },
        hi: { title: titleHi, summary: summaryHi, benefits: benefitsHi, ministry: ministryHi },
        ml: { title: titleMl, summary: summaryMl, benefits: benefitsMl, ministry: ministryMl }
      }
    };

    const custom = JSON.parse(localStorage.getItem('ss_custom_schemes') || '[]');
    custom.unshift(newScheme);
    localStorage.setItem('ss_custom_schemes', JSON.stringify(custom));

    setIsPublishing(false);
    alert('Scheme published and translated automatically into Tamil, Hindi, and Malayalam! 🎉');

    // Reset Form
    setTitle('');
    setMinistry('');
    setBenefits('');
    setSummary('');
    setUrl('');
    onRefreshSchemes();
  };

  const handleDeleteScheme = (schemeId) => {
    if (window.confirm('Delete this scheme record?')) {
      let custom = JSON.parse(localStorage.getItem('ss_custom_schemes') || '[]');
      if (custom.some(s => s.id === schemeId)) {
        custom = custom.filter(s => s.id !== schemeId);
        localStorage.setItem('ss_custom_schemes', JSON.stringify(custom));
      } else {
        const deleted = JSON.parse(localStorage.getItem('ss_deleted_schemes') || '[]');
        deleted.push(schemeId);
        localStorage.setItem('ss_deleted_schemes', JSON.stringify(deleted));
      }
      onRefreshSchemes();
    }
  };

  const handleToggleFeedback = (id, currentStatus) => {
    const next = currentStatus === 'Pending' ? 'Resolved' : 'Pending';
    DB.updateFeedbackStatus(id, next);
    loadData();
  };

  const handleDeleteFeedback = (id) => {
    if (window.confirm('Delete this citizen feedback record?')) {
      DB.deleteFeedback(id);
      loadData();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 text-white p-6 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-black">Supervisory Control Dashboard</h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Manage scheme catalog, configure application documents, and monitor throughput.
          </p>
        </div>
        <button
          type="button"
          onClick={onReturnToCitizen}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all"
        >
          ← Return to Citizen Portal
        </button>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
          <div className="text-3xl font-extrabold text-blue-600">{visitors}</div>
          <div className="text-xs font-bold text-slate-500 uppercase mt-1">Citizens Reached</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
          <div className="text-3xl font-extrabold text-emerald-600">{allSchemes.length}</div>
          <div className="text-xs font-bold text-slate-500 uppercase mt-1">Active Schemes</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
          <div className="text-3xl font-extrabold text-amber-600">{feedbacks.length}</div>
          <div className="text-xs font-bold text-slate-500 uppercase mt-1">Feedback Inquiries</div>
        </div>
      </div>

      {/* Add Scheme Form */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h3 className="font-bold text-base text-slate-900 mb-4">Publish New Welfare Scheme</h3>
        <form onSubmit={handleAddScheme} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Scheme Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Jurisdiction Level *</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Central">Central (National)</option>
              <option value="State">State Specific</option>
            </select>
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">State / Region *</label>
            <input
              type="text"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Students">Students & Youth</option>
              <option value="Women">Women</option>
              <option value="Farmers">Farmers</option>
              <option value="Entrepreneurs">Entrepreneurs / MSME</option>
            </select>
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Social Quota *</label>
            <select
              value={caste}
              onChange={(e) => setCaste(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Categories</option>
              <option value="SC/ST/OBC">SC/ST/OBC</option>
              <option value="Minority">Minority</option>
            </select>
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Max Annual Income (₹) *</label>
            <input
              type="number"
              value={maxIncome}
              onChange={(e) => setMaxIncome(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Ministry / Directorate *</label>
            <input
              type="text"
              value={ministry}
              onChange={(e) => setMinistry(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Benefits Statement *</label>
            <input
              type="text"
              value={benefits}
              onChange={(e) => setBenefits(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Summary Description *</label>
            <textarea
              rows="2"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Official Application URL *</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isPublishing}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold rounded-xl text-sm shadow-md transition-all"
            >
              {isPublishing ? "Translating across Tamil, Hindi & Malayalam... ⏳" : "Publish Welfare Scheme 🚀"}
            </button>
          </div>
        </form>
      </div>

      {/* Citizen Feedback Logs */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h3 className="font-bold text-base text-slate-900 mb-3">Citizen Inquiries & Grievances</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Citizen</th>
                <th className="py-2.5 px-3">Subject & Message</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {feedbacks.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-slate-400">
                    No citizen inquiries logged.
                  </td>
                </tr>
              ) : (
                feedbacks.map((f) => (
                  <tr key={f.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-bold">{f.type}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-800">{f.name}</div>
                      <div className="text-slate-400 text-[11px]">{f.email}</div>
                    </td>
                    <td className="py-2.5 px-3 max-w-xs">
                      <div className="font-semibold text-slate-800 truncate">{f.subject}</div>
                      <div className="text-slate-500 text-[11px] truncate">{f.message}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        f.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {f.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleFeedback(f.id, f.status)}
                          className="px-2 py-1 text-[11px] font-bold rounded border border-slate-200 bg-white hover:bg-slate-50"
                        >
                          {f.status === 'Pending' ? 'Resolve' : 'Reopen'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteFeedback(f.id)}
                          className="px-2 py-1 text-[11px] font-bold rounded border border-rose-200 text-rose-600 bg-white hover:bg-rose-50"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scheme Directory Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h3 className="font-bold text-base text-slate-900 mb-3">Scheme Directory ({allSchemes.length})</h3>
        <div className="overflow-x-auto max-h-96">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider sticky top-0 bg-white">
                <th className="py-2.5 px-3">Scheme Title</th>
                <th className="py-2.5 px-3">Jurisdiction</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allSchemes.slice(0, 60).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3 font-semibold text-slate-800">{s.title}</td>
                  <td className="py-2.5 px-3 text-slate-500">{s.level} ({s.state})</td>
                  <td className="py-2.5 px-3 text-slate-500">{s.category}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingDocsScheme(s)}
                        className="px-2.5 py-1 text-[11px] font-bold text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Edit Required Documents Checklist"
                      >
                        📄 Docs
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteScheme(s.id)}
                        className="px-2 py-1 text-[11px] font-bold text-rose-600 border border-rose-200 bg-white rounded-lg hover:bg-rose-50 transition-colors"
                        title="Delete Scheme"
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingDocsScheme && (
        <EditDocsModal
          scheme={editingDocsScheme}
          isOpen={Boolean(editingDocsScheme)}
          onClose={() => setEditingDocsScheme(null)}
          onSaved={() => onRefreshSchemes()}
        />
      )}
    </div>
  );
}