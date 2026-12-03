import React, { useState, useEffect } from 'react';

// Default document lists matching your core database
const defaultDocsMap = {
  "pmis-2024": [
    { name: "Government ID / Identity Card (Mobile Linked)", mandatory: true },
    { name: "Educational Marksheets (10th, 12th & Degree/Diploma)", mandatory: true },
    { name: "Active Bank Account Passbook (Direct Benefit Transfer Seeded)", mandatory: true },
    { name: "Updated Resume / Bio-data (PDF)", mandatory: false },
    { name: "Community / Category Certificate (SC/ST/OBC/EWS)", mandatory: false }
  ],
  "pm-suryaghar": [
    { name: "Electricity Consumer Bill (Last 6 Months)", mandatory: true },
    { name: "Identity Proof of Electricity Bill Owner", mandatory: true },
    { name: "Roof Ownership Document / Property Tax Receipt", mandatory: true },
    { name: "Active Bank Account Passbook / Cancelled Cheque", mandatory: true }
  ],
  "default_Students": [
    { name: "Identity Proof (Mobile Linked)", mandatory: true },
    { name: "College ID / Bonafide Student Certificate", mandatory: true },
    { name: "Previous Academic Qualifying Marksheet", mandatory: true },
    { name: "Annual Family Income Certificate", mandatory: true },
    { name: "Bank Passbook Linked with DBT", mandatory: true }
  ],
  "default_Women": [
    { name: "Identity Proof (Mobile Linked)", mandatory: true },
    { name: "Family Ration Card / Smart Card", mandatory: true },
    { name: "Bank Passbook in Household Woman Head's Name", mandatory: true },
    { name: "Income / Residence Proof Certificate", mandatory: true }
  ],
  "default_Farmers": [
    { name: "Identity Proof (Mobile Linked)", mandatory: true },
    { name: "Agricultural Land Record (Patta / Chitta / RoR)", mandatory: true },
    { name: "Bank Passbook Linked with DBT", mandatory: true },
    { name: "Kisan Credit Card (if available)", mandatory: false }
  ],
  "default_Entrepreneurs": [
    { name: "Identity Proof & PAN Card", mandatory: true },
    { name: "Business Registration / Udyam MSME Certificate", mandatory: true },
    { name: "Project Business Proposal / DPR", mandatory: true },
    { name: "Last 6 Months Bank Statement", mandatory: true }
  ]
};

export default function EditDocsModal({ scheme, isOpen, onClose, onSaved }) {
  const [docsText, setDocsText] = useState('');

  const getInitialDocs = () => {
    if (!scheme) return [];
    const customDocs = JSON.parse(localStorage.getItem('ss_custom_docs') || '{}');
    if (customDocs[scheme.id] && Array.isArray(customDocs[scheme.id])) {
      return customDocs[scheme.id];
    }
    return defaultDocsMap[scheme.id] || defaultDocsMap[`default_${scheme.category}`] || defaultDocsMap['default_Students'];
  };

  useEffect(() => {
    if (scheme && isOpen) {
      const docs = getInitialDocs();
      const formatted = docs
        .map(d => (d.mandatory ? d.name : `${d.name} (Optional)`))
        .join('\n');
      setDocsText(formatted);
    }
  }, [scheme, isOpen]);

  if (!isOpen || !scheme) return null;

  const handleSave = (e) => {
    e.preventDefault();
    const lines = docsText
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 0);

    const parsedDocs = lines.map(line => {
      const isOptional = /\(optional\)$/i.test(line);
      const cleanName = line.replace(/\(optional\)$/i, '').trim();
      return {
        name: cleanName,
        mandatory: !isOptional
      };
    });

    const customDocsMap = JSON.parse(localStorage.getItem('ss_custom_docs') || '{}');
    customDocsMap[scheme.id] = parsedDocs;
    localStorage.setItem('ss_custom_docs', JSON.stringify(customDocsMap));

    alert('Required documents checklist updated successfully!');
    if (onSaved) onSaved();
    onClose();
  };

  const handleResetToDefault = () => {
    if (window.confirm('Reset this scheme back to system default documents?')) {
      const customDocsMap = JSON.parse(localStorage.getItem('ss_custom_docs') || '{}');
      delete customDocsMap[scheme.id];
      localStorage.setItem('ss_custom_docs', JSON.stringify(customDocsMap));

      const fallback = defaultDocsMap[scheme.id] || defaultDocsMap[`default_${scheme.category}`] || defaultDocsMap['default_Students'];
      setDocsText(fallback.map(d => (d.mandatory ? d.name : `${d.name} (Optional)`)).join('\n'));
      alert('Documents reset to system default.');
      if (onSaved) onSaved();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-2xl font-bold leading-none"
        >
          &times;
        </button>

        <div className="mb-4">
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 uppercase mb-1">
            Scheme Documents
          </span>
          <h2 className="text-lg font-bold text-slate-900 leading-snug">
            {scheme.title}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Enter one document per line. Append <code>(Optional)</code> to mark non-mandatory documents.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Document Checklist Requirements
            </label>
            <textarea
              rows={8}
              value={docsText}
              onChange={(e) => setDocsText(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-mono text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
              placeholder="e.g. Identity Proof (Mobile Linked)&#10;College Bonafide Certificate&#10;Community Certificate (Optional)"
              required
            />
            <small className="block text-[11px] text-slate-400 mt-1">
              All un-tagged items will default to <strong>Mandatory</strong>.
            </small>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-sm transition-all"
            >
              Save Documents 💾
            </button>
            <button
              type="button"
              onClick={handleResetToDefault}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs sm:text-sm transition-colors"
            >
              Reset Default
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}