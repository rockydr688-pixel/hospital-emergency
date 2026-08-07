import React from 'react';
import { ShieldAlert, PhoneCall, HeartPulse, Building2, Ambulance, Bot } from 'lucide-react';

export const Footer = ({ setActiveSection, onOpenFirstAid }) => {
  return (
    <footer className="bg-slate-950 text-white border-t-4 border-red-600 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold text-xl shadow border border-white/20">
                🚑
              </div>
              <div>
                <span className="font-impact text-2xl uppercase tracking-wide text-white">
                  PULSERESCUE <span className="text-red-500 font-extrabold text-xs">AI</span>
                </span>
                <p className="text-[10px] text-red-300 font-bold uppercase">24/7 Emergency Medical Response</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Instant medical triage, nearest emergency hospital bed locator, interactive route directions, and live ambulance driver dispatch.
            </p>

            <div className="pt-2">
              <a
                href="tel:911"
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-impact uppercase text-sm rounded-xl shadow-lg transition-all"
              >
                <PhoneCall className="w-4 h-4" /> Call 911 / 102 Emergency
              </a>
            </div>
          </div>

          {/* Col 2: Emergency Network */}
          <div>
            <h4 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2">
              Emergency Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300 font-semibold">
              <li>
                <button onClick={() => setActiveSection('hospitals')} className="hover:text-red-400 transition-colors flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-red-500" /> Nearby ER Hospitals
                </button>
              </li>
              <li>
                <button onClick={() => setActiveSection('ambulances')} className="hover:text-red-400 transition-colors flex items-center gap-2">
                  <Ambulance className="w-4 h-4 text-red-500" /> Dispatch Nearby Ambulance
                </button>
              </li>
              <li>
                <button onClick={() => setActiveSection('chatbot')} className="hover:text-red-400 transition-colors flex items-center gap-2">
                  <Bot className="w-4 h-4 text-red-500" /> AI Symptom Checker
                </button>
              </li>
              <li>
                <button onClick={onOpenFirstAid} className="hover:text-red-400 transition-colors flex items-center gap-2">
                  <HeartPulse className="w-4 h-4 text-red-500" /> CPR & First-Aid Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Care Specialties */}
          <div>
            <h4 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2">
              Emergency Specialties
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>🫀 Level-1 Cardiac & Cath Lab Center</li>
              <li>🚑 Road Accident & Severe Trauma Unit</li>
              <li>🫁 ICU & Mechanical Ventilator Support</li>
              <li>🧠 FAST Stroke & Neuro Emergency</li>
              <li>🔥 Burn Unit & Plastic Surgery</li>
              <li>👶 Pediatric Emergency Intensive Care</li>
            </ul>
          </div>

          {/* Col 4: Rapid Assistance */}
          <div>
            <h4 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2">
              Hotline & Verification
            </h4>
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <p className="font-bold text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-red-500" /> ISO 9001 Emergency Certified
              </p>
              <p className="text-slate-400">
                All listed hospital beds & ambulance drivers are verified by local emergency healthcare boards.
              </p>
            </div>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-semibold gap-4">
          <p>© {new Date().getFullYear()} PulseRescue AI Network. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Emergency Dispatch</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Hospital Onboarding API</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
