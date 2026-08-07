import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, ShieldAlert, HeartPulse, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, Ambulance, PhoneCall } from 'lucide-react';

export const SymptomChatbot = ({ onSelectCategory, onQuickDispatch }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello, I am PulseRescue AI Medical Symptom Triage Assistant. Please describe what symptoms or medical issue you or the patient are experiencing right now.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        'Chest pain radiating to left arm & sweating',
        'Severe bleeding from accident wound',
        'Sudden face numbness & slurred speech (FAST)',
        'Difficulty breathing and gasping for air',
        'Child with high fever and rash'
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing]);

  const handleSend = async (symptomText = null) => {
    const text = symptomText || input;
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!symptomText) setInput('');
    setTyping(true);

    try {
      const res = await fetch('http://localhost:5000/api/symptom-triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms: text })
      });
      const data = await res.json();

      if (data.success) {
        const { urgency, alertTitle, primaryAdvice, recommendedSpecialty, firstAid, immediateActionRequired } = data.analysis;

        const botMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          text: primaryAdvice,
          triage: {
            urgency,
            alertTitle,
            recommendedSpecialty,
            firstAid,
            immediateActionRequired
          },
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, botMsg]);
      }
    } catch (err) {
      // Local Triage Fallback
      const textLower = text.toLowerCase();
      let urgency = 'MODERATE';
      let alertTitle = 'Non-Critical Triage Assessment';
      let primaryAdvice = 'Symptoms appear non-life-threatening. Monitor closely or visit an urgent care center.';
      let recommendedSpecialty = 'General';
      let firstAid = ['Rest comfortably and drink fluids.', 'Seek doctor consultation if symptoms worsen.'];

      if (textLower.includes('chest') || textLower.includes('heart')) {
        urgency = 'CRITICAL';
        alertTitle = '🚨 CRITICAL CARDIAC EVALUATION';
        primaryAdvice = 'High risk of acute cardiac emergency! Dispatch an ALS ambulance immediately.';
        recommendedSpecialty = 'Cardiac';
        firstAid = [
          'Sit the patient upright in a comfortable chair.',
          'Loosen tight clothing around neck and chest.',
          'Keep patient calm and do not let them walk.'
        ];
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: primaryAdvice,
          triage: { urgency, alertTitle, recommendedSpecialty, firstAid, immediateActionRequired: urgency === 'CRITICAL' },
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <section id="chatbot" className="py-12 bg-slate-950 text-white border-b-2 border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/20 border border-red-500/40 text-red-400 rounded-full text-xs font-bold mb-3">
            <Sparkles className="w-4 h-4" /> AI Emergency Triage Diagnostic System
          </div>
          <h2 className="font-impact text-3xl sm:text-4xl text-white uppercase tracking-tight">
            AI SYMPTOM CHECKER & HEALTH TRIAGE
          </h2>
          <p className="text-sm text-slate-300 font-medium max-w-xl mx-auto mt-1">
            Describe your symptoms for instant medical urgency classification, specialized hospital match & emergency first-aid steps.
          </p>
        </div>

        {/* Chat Window Container */}
        <div className="bg-slate-900 border-2 border-red-600/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[600px]">
          
          {/* Top Bar */}
          <div className="bg-gradient-to-r from-red-900 via-red-800 to-slate-900 p-4 border-b border-red-600/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-red-700 flex items-center justify-center font-bold text-xl shadow">
                🤖
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-base text-white flex items-center gap-2">
                  PulseRescue AI Medical Triage
                </h3>
                <p className="text-xs text-red-200 font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  Active Clinical AI Engine
                </p>
              </div>
            </div>

            <button
              onClick={onQuickDispatch}
              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow flex items-center gap-1.5"
            >
              <Ambulance className="w-4 h-4" /> 1-Tap Dispatch
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-950/60">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-8 h-8 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold text-sm shrink-0 mt-1 shadow">
                    🤖
                  </div>
                )}

                <div className={`max-w-xl space-y-3 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  
                  {/* Message Bubble */}
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-red-600 text-white font-semibold rounded-tr-none shadow-md'
                        : 'bg-slate-900 text-slate-200 border border-slate-700 rounded-tl-none shadow-lg'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="text-[10px] text-slate-400 mt-2 block text-right font-mono">
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Triage Output Box if present */}
                  {msg.triage && (
                    <div className="bg-slate-900 border-2 border-red-600/60 rounded-2xl p-4 space-y-3 shadow-xl">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className={`px-2.5 py-1 text-xs font-black rounded-lg uppercase ${
                          msg.triage.urgency === 'CRITICAL' ? 'bg-red-600 text-white animate-pulse' : 'bg-amber-600 text-white'
                        }`}>
                          {msg.triage.alertTitle}
                        </span>
                        <span className="text-xs font-bold text-slate-400">
                          Recommended Specialty: <strong className="text-red-400">{msg.triage.recommendedSpecialty}</strong>
                        </span>
                      </div>

                      {/* First Aid Steps */}
                      {msg.triage.firstAid && msg.triage.firstAid.length > 0 && (
                        <div>
                          <span className="text-xs font-extrabold text-red-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                            <HeartPulse className="w-3.5 h-3.5" /> Emergency First Aid Instructions:
                          </span>
                          <ul className="space-y-1">
                            {msg.triage.firstAid.map((step, idx) => (
                              <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                                <span className="font-mono text-red-500 font-bold shrink-0">{idx + 1}.</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Quick Action buttons */}
                      <div className="pt-2 flex flex-wrap items-center gap-2 border-t border-slate-800">
                        <button
                          onClick={() => {
                            if (onSelectCategory) onSelectCategory(msg.triage.recommendedSpecialty);
                          }}
                          className="py-2 px-3 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl shadow flex items-center gap-1.5"
                        >
                          <Building2 className="w-3.5 h-3.5" />
                          <span>Find {msg.triage.recommendedSpecialty} Hospital</span>
                        </button>

                        <button
                          onClick={onQuickDispatch}
                          className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/40 text-xs font-extrabold rounded-xl flex items-center gap-1.5"
                        >
                          <Ambulance className="w-3.5 h-3.5" />
                          <span>Dispatch Ambulance Now</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Suggestion Chips */}
                  {msg.suggestions && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {msg.suggestions.map((sug, i) => (
                        <button
                          key={i}
                          onClick={() => handleSend(sug)}
                          className="px-3 py-1.5 bg-slate-900 hover:bg-red-600/20 border border-slate-700 hover:border-red-500 text-slate-300 hover:text-white text-xs font-medium rounded-xl transition-all"
                        >
                          ⚡ {sug}
                        </button>
                      ))}
                    </div>
                  )}

                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center font-bold text-sm shrink-0 mt-1">
                    <User className="w-4 h-4 text-red-400" />
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex gap-3 items-center text-slate-400 text-xs font-medium p-2">
                <div className="w-7 h-7 rounded-xl bg-red-600 text-white flex items-center justify-center text-xs">🤖</div>
                <span className="flex items-center gap-1">
                  AI Analyzing Clinical Symptoms <span className="animate-pulse">...</span>
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-4 bg-slate-900 border-t border-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Describe your symptoms (e.g., severe chest pain, deep cut bleeding, difficulty breathing)..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-600 font-medium placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
