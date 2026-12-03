import React, { useState, useEffect } from 'react';
import { I18N } from '../data/translations';
import { translateClientText } from '../services/translator';

const documentsMap = {
  en: {
    "pmis-2024": [
      { name: "Government ID / Identity Card (Mobile Linked)", mandatory: true },
      { name: "Educational Marksheets (10th, 12th & Degree/Diploma)", mandatory: true },
      { name: "Active Bank Account Passbook (DBT Seeded)", mandatory: true },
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
  },
  ta: {
    "pmis-2024": [
      { name: "அரசு அடையாள அட்டை (தொலைபேசி எண் இணைக்கப்பட்டது)", mandatory: true },
      { name: "கல்வி சான்றிதழ்கள் (10, 12 மற்றும் பட்டய/பட்டப்படிப்பு மதிப்பெண் சான்றிதழ்)", mandatory: true },
      { name: "நேரடி வங்கிப் பரிமாற்றம் (DBT) இணைக்கப்பட்ட சேமிப்பு வங்கி கணக்கு புத்தகம்", mandatory: true },
      { name: "சுயவிவரக் குறிப்பு / ரெஸ்யூம் (PDF)", mandatory: false },
      { name: "ஜாதி / சமூகப் பிரிவு சான்றிதழ் (பொருந்துமாயின்)", mandatory: false }
    ],
    "pm-suryaghar": [
      { name: "சமீபத்திய மின் கட்டண ரசீது (கடந்த 6 மாதங்கள்)", mandatory: true },
      { name: "மின் இணைப்பு உரிமையாளரின் அடையாள அட்டை", mandatory: true },
      { name: "வீட்டின் மொட்டை மாடி உரிமை ஆவணம் / வீட்டு வரி ரசீது", mandatory: true },
      { name: "வங்கி பாஸ்புக் / காசோலை நகல்", mandatory: true }
    ],
    "default_Students": [
      { name: "அரசு அடையாள அட்டை", mandatory: true },
      { name: "கல்லூரி அடையாள அட்டை / போனஃபைட் சான்றிதழ்", mandatory: true },
      { name: "முந்தைய கல்வி ஆண்டு மதிப்பெண் பட்டியல்", mandatory: true },
      { name: "ஆண்டு குடும்ப வருமானச் சான்றிதழ்", mandatory: true },
      { name: "வங்கி கணக்கு பாஸ்புக் (DBT வசதியுடன்)", mandatory: true }
    ],
    "default_Women": [
      { name: "அரசு அடையாள அட்டை", mandatory: true },
      { name: "குடும்ப அட்டை / ஸ்மார்ட் ரேஷன் கார்டு", mandatory: true },
      { name: "குடும்பத் தலைவி பெயரிலான வங்கி கணக்கு புத்தகம்", mandatory: true },
      { name: "வருமானம் / இருப்பிடச் சான்றிதழ்", mandatory: true }
    ],
    "default_Farmers": [
      { name: "அரசு அடையாள அட்டை", mandatory: true },
      { name: "விவசாய நில ஆவணம் (பட்டா / சிட்டா / அடங்கல்)", mandatory: true },
      { name: "வங்கி பாஸ்புக் நகல் (DBT வசதியுடன்)", mandatory: true },
      { name: "கிசான் கிரெடிட் கார்டு (இருப்பின்)", mandatory: false }
    ],
    "default_Entrepreneurs": [
      { name: "அடையாள அட்டை மற்றும் பான் கார்டு", mandatory: true },
      { name: "தொழில் பதிவு / உத்யம் MSME சான்றிதழ்", mandatory: true },
      { name: "திட்ட அறிக்கை / தொழில் கடன் மதிப்பீடு (DPR)", mandatory: true },
      { name: "கடந்த 6 மாத வங்கி கணக்கு அறிக்கை", mandatory: true }
    ]
  },
  hi: {
    "pmis-2024": [
      { name: "सरकारी पहचान पत्र (मोबाइल नंबर लिंक)", mandatory: true },
      { name: "शैक्षणिक अंकतालिका (10वीं, 12वीं और डिग्री/डिप्लोमा)", mandatory: true },
      { name: "डीबीटी सक्षम बैंक पासबुक", mandatory: true },
      { name: "नवीनतम बायोडाटा / रिज्यूमे (PDF)", mandatory: false },
      { name: "जाति प्रमाण पत्र (यदि लागू हो)", mandatory: false }
    ],
    "pm-suryaghar": [
      { name: "बिजली उपभोक्ता बिल (पिछले 6 माह का)", mandatory: true },
      { name: "बिजली कनेक्शन धारक का पहचान पत्र", mandatory: true },
      { name: "छत का स्वामित्व प्रमाण / गृह कर रसीद", mandatory: true },
      { name: "बैंक खाता पासबुक / रद्द चेक", mandatory: true }
    ],
    "default_Students": [
      { name: "सरकारी पहचान पत्र", mandatory: true },
      { name: "कॉलेज आईडी / बोनाफाइड सर्टिफिकेट", mandatory: true },
      { name: "पिछली परीक्षा की अंकतालिका", mandatory: true },
      { name: "पारिवारिक आय प्रमाण पत्र", mandatory: true },
      { name: "डीबीटी सक्रिय बैंक खाता पासबुक", mandatory: true }
    ],
    "default_Women": [
      { name: "सरकारी पहचान पत्र", mandatory: true },
      { name: "राशन कार्ड / परिवार समग्र आईडी", mandatory: true },
      { name: "महिला मुखिया के नाम बैंक खाता पासबुक", mandatory: true },
      { name: "निवास एवं आय प्रमाण पत्र", mandatory: true }
    ],
    "default_Farmers": [
      { name: "सरकारी पहचान पत्र", mandatory: true },
      { name: "कृषि भूमि रिकॉर्ड (खतौनी / जमाबंदी / पट्टा)", mandatory: true },
      { name: "डीबीटी सक्रिय बैंक खाता पासबुक", mandatory: true },
      { name: "किसान क्रेडिट कार्ड (यदि उपलब्ध हो)", mandatory: false }
    ],
    "default_Entrepreneurs": [
      { name: "पहचान पत्र एवं पैन कार्ड", mandatory: true },
      { name: "व्यवसाय पंजीकरण / उद्यम एमएसएमई प्रमाणपत्र", mandatory: true },
      { name: "परियोजना विस्तृत रिपोर्ट (DPR)", mandatory: true },
      { name: "पिछले 6 माह का बैंक खाता विवरण", mandatory: true }
    ]
  },
  ml: {
    "pmis-2024": [
      { name: "തിരിച്ചറിയൽ രേഖ (മൊബൈൽ നമ്പർ ലിങ്ക് ചെയ്തത്)", mandatory: true },
      { name: "വിദ്യാഭ്യാസ സർട്ടിഫിക്കറ്റുകൾ (10, 12, ഡിഗ്രി മാർക്ക് ലിസ്റ്റ്)", mandatory: true },
      { name: "ഡിബിടി ലിങ്ക് ചെയ്ത ബാങ്ക് പാസ്സ്ബുക്ക്", mandatory: true },
      { name: "ബയോഡാറ്റ / റെസ്യുമെ (PDF)", mandatory: false },
      { name: "ജാതി സർട്ടിഫിക്കറ്റ് (ബാധകമെങ്കിൽ)", mandatory: false }
    ],
    "pm-suryaghar": [
      { name: "വൈദ്യുതി ബിൽ (കഴിഞ്ഞ 6 മാസത്തെ)", mandatory: true },
      { name: "ഉപഭോക്താവിന്റെ തിരിച്ചറിയൽ രേഖ", mandatory: true },
      { name: "മേൽക്കൂര ഉടമസ്ഥാവകാശ രേഖ / നികുതി രസീത്", mandatory: true },
      { name: "ബാങ്ക് പാസ്സ്ബുക്ക് / ക്യാൻസൽ ചെയ്ത ചെക്ക്", mandatory: true }
    ],
    "default_Students": [
      { name: "തിരിച്ചറിയൽ രേഖ", mandatory: true },
      { name: "കോളേജ് ഐഡി / ബോണഫൈഡ് സർട്ടിഫിക്കറ്റ്", mandatory: true },
      { name: "മുൻ പരീക്ഷാ മാർക്ക് ലിസ്റ്റ്", mandatory: true },
      { name: "വരുമാന സർട്ടിഫിക്കറ്റ്", mandatory: true },
      { name: "ബാങ്ക് പാസ്സ്ബുക്ക് (DBT)", mandatory: true }
    ],
    "default_Women": [
      { name: "തിരിച്ചറിയൽ രേഖ", mandatory: true },
      { name: "റേഷൻ കാർഡ്", mandatory: true },
      { name: "കുടുംബനാഥയുടെ പേരിലുള്ള ബാങ്ക് പാസ്സ്ബുക്ക്", mandatory: true },
      { name: "താമസ-വരുമാന സർട്ടിഫിക്കറ്റ്", mandatory: true }
    ],
    "default_Farmers": [
      { name: "തിരിച്ചറിയൽ രേഖ", mandatory: true },
      { name: "ഭൂനികുതി രസീത് / പട്ടയം", mandatory: true },
      { name: "ബാങ്ക് പാസ്സ്ബുക്ക് (DBT)", mandatory: true },
      { name: "കിസാൻ ക്രെഡിറ്റ് കാർഡ് (ഉണ്ടെങ്കിൽ)", mandatory: false }
    ],
    "default_Entrepreneurs": [
      { name: "തിരിച്ചറിയൽ രേഖയും പാൻ കാർഡും", mandatory: true },
      { name: "ഉദ്യം എംഎസ്എംഇ രജിസ്ട്രേഷൻ സർട്ടിഫിക്കറ്റ്", mandatory: true },
      { name: "പ്രൊജക്റ്റ് റിപ്പോർട്ട് (DPR)", mandatory: true },
      { name: "കഴിഞ്ഞ 6 മാസത്തെ ബാങ്ക് സ്റ്റേറ്റ്‌മെന്റ്", mandatory: true }
    ]
  }
};

export default function SchemeDetailsModal({ scheme, currentLang, onClose }) {
  const [renderedDocs, setRenderedDocs] = useState([]);
  const [translating, setTranslating] = useState(false);

  const t = I18N[currentLang] || I18N['en'];

  useEffect(() => {
    if (!scheme) return;

    const langKey = documentsMap[currentLang] ? currentLang : 'en';
    const customDocs = JSON.parse(localStorage.getItem('ss_custom_docs') || '{}');

    // 1. Check if user configured custom admin documents for this scheme
    if (customDocs[scheme.id] && Array.isArray(customDocs[scheme.id])) {
      if (currentLang === 'en') {
        setRenderedDocs(customDocs[scheme.id]);
      } else {
        // Run client-side auto translation for custom documents
        setTranslating(true);
        Promise.all(
          customDocs[scheme.id].map(async (doc) => {
            const translatedName = await translateClientText(doc.name, currentLang);
            return { ...doc, name: translatedName };
          })
        ).then((translatedList) => {
          setRenderedDocs(translatedList);
          setTranslating(false);
        });
      }
      return;
    }

    // 2. Load built-in multilingual documents dictionary
    const langDict = documentsMap[langKey] || documentsMap['en'];
    const docs = langDict[scheme.id] ||
                 langDict[`default_${scheme.category}`] ||
                 documentsMap['en']['default_Students'];

    setRenderedDocs(docs);
  }, [scheme, currentLang]);

  if (!scheme) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-2xl font-bold leading-none"
        >
          &times;
        </button>

        <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-md mb-2 ${
          scheme.level === 'Central' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'
        }`}>
          {scheme.level} • {scheme.displayState || scheme.state}
        </span>

        <h2 className="text-xl font-bold text-slate-900 mb-1">{scheme.title}</h2>
        <p className="text-xs font-medium text-blue-600 mb-4">🏛️ {scheme.ministry}</p>

        <div className="space-y-3 text-sm text-slate-700 mb-6">
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-1">
              {t.schemeSummaryHead || "🎯 Scheme Summary"}
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm">{scheme.summary}</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-1">
              {t.schemeBenefitsHead || "💰 Entitled Benefits"}
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm">{scheme.benefits}</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-1">
              {t.schemeCriteriaHead || "📋 Eligibility Criteria"}
            </h4>
            <p className="text-slate-600 text-xs">
              {t.schemeQuotaLabel || "Quota"}: <strong>{scheme.caste}</strong> • {t.schemeIncomeLimitLabel || "Income Limit"}: <strong>
                {scheme.maxIncome >= 9999999 ? (t.schemeNoLimit || 'No Limit') : `₹${scheme.maxIncome.toLocaleString('en-IN')}`}
              </strong>
            </p>
          </div>
        </div>

        {/* Required Documents Section */}
        <div className="border-t border-slate-200 pt-4 mb-6">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-bold text-slate-900 text-sm">
              {t.docsHeading || "📑 Required Documents to Apply"}
            </h4>
            {translating && (
              <span className="text-[11px] text-blue-600 animate-pulse font-medium">Translating... ⏳</span>
            )}
          </div>
          <p className="text-xs text-slate-500 mb-3">
            {t.docsSub || "Keep these original certificates and scanned copies ready before starting:"}
          </p>

          <ul className="space-y-2">
            {renderedDocs.map((doc, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between text-xs sm:text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <span>📄</span>
                  <span className="text-slate-800 font-medium">{doc.name}</span>
                </div>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                  doc.mandatory ? 'bg-rose-100 text-rose-700' : 'bg-slate-200 text-slate-600'
                }`}>
                  {doc.mandatory ? (t.docMandatory || 'Mandatory') : (t.docOptional || 'Optional')}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={scheme.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl shadow-sm transition-all text-sm"
        >
          {t.applyBtn || "Apply on Official Portal ↗"}
        </a>
      </div>
    </div>
  );
}