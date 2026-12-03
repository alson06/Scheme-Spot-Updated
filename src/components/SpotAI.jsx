import React, { useState, useRef, useEffect } from 'react';

export default function SpotAI({ allSchemes, onOpenSchemeDetails }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Vanakkam! 🙏 I am Spot AI, your welfare guide. You can ask me anything in English, தமிழ், Tanglish, or हिन्दी.\n\n"Enakku scholarship venum", "Solar subsidy in Tamil Nadu", or describe your situation!'
    }
  ]);

  const messagesEndRef = useRef(null);
  const WORKER_PROXY_URL = "https://scheme-spot-ai.alsonraj2836.workers.dev";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  // Greeting detection matching the original logic
  const detectGreeting = (text) => {
    const clean = text.trim().toLowerCase();
    const isGreeting = /^(hi|hello|hey|vanakkam|namaste|namaskar|good\s*(morning|afternoon|evening)|howdy|hai)\b/i.test(clean);
    const isShort = clean.split(/\s+/).length <= 3;

    if (isGreeting && isShort) {
      if (/vanakkam/i.test(clean)) {
        return "Vanakkam! 🙏 Naan Spot AI, ungaloda welfare scheme consultant. Ungalukko illa unga kudumbathukko thevaipadura scholarships, subsidies, loan, alladhu magalir thittangal pathi enkitta kekaalam. Enna scheme pathi therinjukanum?";
      } else if (/namaste|namaskar/i.test(clean)) {
        return "नमस्ते! 🙏 मैं Spot AI हूँ, आपका सरकारी कल्याण योजना सलाहकार। आप मुझसे छात्रवृत्ति, पेंशन, सब्सिडी या व्यापार ऋण के बारे में पूछ सकते हैं। बताइए, मैं आपकी क्या सहायता करूँ?";
      } else {
        return "Hello! 👋 I am Spot AI, your government welfare guide. I can help you find student scholarships, women's livelihood schemes, farmer subsidies, or business loans. What kind of scheme are you looking for today?";
      }
    }
    return null;
  };

  // Local scheme matcher matching original keyword patterns
  const searchLocalSchemes = (query) => {
    const q = query.toLowerCase();
    const isWomen = /(women|magalir|pengal|amma|mother|mummy|thaai|akka|thangai|girl|kanya|mahila|urimai|vidhavai|widow)/i.test(q);
    const isStudent = /(student|padikka|padipu|college|school|engg|engineering|degree|scholarship|marksheet|fees|kalvi|diploma)/i.test(q);
    const isSolar = /(solar|power|electricity|bijli|current|eb|roof|mottai\s*maadi|velicham)/i.test(q);
    const isFarmer = /(farmer|agriculture|agri|vivasaayam|kisan|crop|land|payir|nel|vivasayi|kadan|pasu|maadu)/i.test(q);
    const isBusiness = /(business|loan|mudra|msme|startup|kadhan|kadai|thozhil|thozhilmunaivor|self\s*employed)/i.test(q);

    return allSchemes.filter(s => {
      const matchTitle = s.title.toLowerCase().includes(q);
      const matchCat = s.category.toLowerCase().includes(q);
      const matchMin = s.ministry.toLowerCase().includes(q);

      if (isWomen && s.category === 'Women') return true;
      if (isStudent && s.category === 'Students') return true;
      if (isSolar && (s.id.includes('solar') || s.id.includes('suryaghar'))) return true;
      if (isFarmer && s.category === 'Farmers') return true;
      if (isBusiness && s.category === 'Entrepreneurs') return true;

      return matchTitle || matchCat || matchMin;
    }).slice(0, 3);
  };

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || inputVal).trim();
    if (!text) return;

    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');

    const greeting = detectGreeting(text);
    if (greeting) {
      setMessages(prev => [...prev, { sender: 'bot', text: greeting }]);
      return;
    }

    setIsLoading(true);
    const matches = searchLocalSchemes(text);

    let botReplyText = "Here are matching welfare schemes from our catalog:";
    try {
      const matchedContext = matches.map(s => 
        `- ${s.title} (${s.level}, ${s.state}): ${s.benefits}. Quota: ${s.caste}, Max Income: ₹${s.maxIncome}`
      ).join('\n');

      const res = await fetch(WORKER_PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: text,
          matchedContext: matchedContext,
          chatHistory: messages.slice(-4).map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            parts: [{ text: m.text }]
          }))
        })
      });

      const data = await res.json();
      if (data && data.reply) {
        botReplyText = data.reply;
      }
    } catch {
      if (matches.length === 0) {
        botReplyText = "Spot AI is experiencing high network demand. Please try again shortly!";
      }
    }

    setIsLoading(false);
    setMessages(prev => [...prev, {
      sender: 'bot',
      text: botReplyText,
      recommendations: matches
    }]);
  };

  return (
    <>
      {/* Floating Toggle Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all"
        title="Chat with Spot AI"
      >
        <span className="text-2xl">🤖</span>
        <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full border border-white">
          AI
        </span>
      </button>

      {/* Slide-out / Pop-up Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] sm:w-96 max-h-[580px] h-[75vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-slate-900 text-white p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🤖</span>
              <div>
                <h4 className="font-bold text-sm leading-none">Spot AI</h4>
                <span className="text-[11px] text-slate-300">Welfare Scheme Assistant</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white text-xl font-bold p-1 leading-none"
            >
              &times;
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-slate-50 text-xs sm:text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] whitespace-pre-line leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200 shadow-xs rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Embedded Matching Scheme Cards */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="w-full mt-2 space-y-2">
                    <p className="font-bold text-[11px] text-slate-500 uppercase tracking-wider">
                      Recommended Schemes:
                    </p>
                    {msg.recommendations.map((rec) => (
                      <div
                        key={rec.id}
                        className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs flex flex-col gap-1.5"
                      >
                        <div className="font-bold text-slate-900 text-xs">{rec.title}</div>
                        <div className="text-[11px] text-emerald-700 font-medium">💰 {rec.benefits}</div>
                        <div className="flex gap-1.5 pt-1">
                          <button
                            type="button"
                            onClick={() => onOpenSchemeDetails(rec)}
                            className="flex-1 py-1 px-2 text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-center"
                          >
                            View Details
                          </button>
                          <a
                            href={rec.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-1 px-2.5 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-center"
                          >
                            Apply ↗
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-1.5 text-slate-400 p-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
            {['🎓 Scholarships', '☀️ Solar Subsidy', '👩 Women Welfare', '💼 Mudra Loans'].map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(chip.slice(2))}
                className="whitespace-nowrap px-2.5 py-1 text-[11px] font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask in English, Tamil, Tanglish..."
              className="flex-1 px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={isLoading || !inputVal.trim()}
              className="p-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl transition-all"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}