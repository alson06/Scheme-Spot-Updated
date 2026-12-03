import React, { useState } from 'react';
import { DB } from '../services/db';

export default function FeedbackModal({ isOpen, onClose, schemes, t }) {
  const [type, setType] = useState('Feedback');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scheme, setScheme] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    DB.addFeedback({
      type,
      name: name.trim(),
      email: email.trim(),
      subject: scheme || 'General Portal Feedback',
      message: message.trim()
    });

    alert('Thank you! Your inquiry/feedback has been recorded.');
    setName('');
    setEmail('');
    setScheme('');
    setMessage('');
    onClose();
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
          <h2 className="text-xl font-bold text-slate-900">{t.feedbackModalTitle}</h2>
          <p className="text-xs text-slate-500 mt-1">{t.feedbackModalSub}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">{t.lblType} *</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Feedback">General Feedback / Suggestion</option>
              <option value="Report Issue">Report Outdated Link / Discrepancy</option>
              <option value="Assistance Request">Guidance / Application Assistance</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">{t.lblName} *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">{t.lblEmail} *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">{t.lblScheme} *</label>
            <select
              value={scheme}
              onChange={(e) => setScheme(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">-- Choose a Scheme --</option>
              <option value="General Portal Feedback">General / Entire Portal</option>
              {schemes.slice(0, 50).map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title} ({s.level})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">{t.lblMessage} *</label>
            <textarea
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-md transition-all"
          >
            {t.submitFeedbackBtn} 📨
          </button>
        </form>
      </div>
    </div>
  );
}