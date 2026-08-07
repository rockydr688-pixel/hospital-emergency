import React, { useState } from 'react';
import { X, HeartPulse, ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const EmergencyFirstAidModal = ({ isOpen, onClose }) => {
  const [activeGuide, setActiveGuide] = useState('cpr');

  if (!isOpen) return null;

  const guides = [
    {
      id: 'cpr',
      title: 'CPR (Adult Resuscitation)',
      icon: '🫀',
      badge: 'LIFE SAVING',
      steps: [
        'Place hands in center of chest (lower half of sternum).',
        'Push HARD and FAST: 100 to 120 compressions per minute.',
        'Allow chest to recoil fully between each compression.',
        'If trained, give 2 rescue breaths after every 30 compressions.',
        'Use AED (Automated External Defibrillator) as soon as available.'
      ]
    },
    {
      id: 'bleeding',
      title: 'Severe Bleeding Control',
      icon: '🩸',
      badge: 'HEMORRHAGE CONTROL',
      steps: [
        'Apply firm, direct pressure on the bleeding wound with a clean cloth.',
        'Maintain continuous pressure without peeking for at least 10 minutes.',
        'Elevate the wound above heart level if no fracture is present.',
        'Do NOT remove objects embedded deeply in the wound.',
        'Apply tourniquet 2-3 inches above wound if limb bleeding cannot be stopped.'
      ]
    },
    {
      id: 'choking',
      title: 'Choking (Heimlich Maneuver)',
      icon: '🫁',
      badge: 'AIRWAY CLEARANCE',
      steps: [
        'Stand behind the victim and wrap arms around their waist.',
        'Make a fist with one hand; place thumb side just above navel.',
        'Grasp fist with other hand and give quick upward abdominal thrusts.',
        'Repeat until object is dislodged or person becomes unconscious.',
        'If unconscious, start chest compressions (CPR).'
      ]
    },
    {
      id: 'stroke',
      title: 'Stroke FAST Protocol',
      icon: '🧠',
      badge: 'NEUROLOGICAL',
      steps: [
        'F - Face: Ask person to smile. Does one side droop?',
        'A - Arms: Ask person to raise both arms. Does one arm drift downward?',
        'S - Speech: Ask person to repeat a simple sentence. Is speech slurred?',
        'T - Time: If you observe any of these, call 911 / Ambulance IMMEDIATELY.',
        'Lay victim on side to prevent choking.'
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-2 border-red-600 overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-red-800 via-red-700 to-red-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/20 hover:bg-black/40 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-red-700 font-bold flex items-center justify-center text-xl shadow">
              🩺
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-white">
                Emergency First-Aid Protocol Guide
              </h3>
              <p className="text-xs text-red-200 font-medium">
                Immediate clinical steps while ambulance is en route
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {/* Guide selection tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
            {guides.map((g) => (
              <button
                key={g.id}
                onClick={() => setActiveGuide(g.id)}
                className={`p-3 rounded-2xl border-2 text-center transition-all ${
                  activeGuide === g.id
                    ? 'border-red-600 bg-red-50 font-extrabold text-red-700 shadow-md'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-red-300 font-bold'
                }`}
              >
                <span className="text-xl block mb-1">{g.icon}</span>
                <span className="text-xs block leading-tight">{g.title.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Active Guide Content */}
          {(() => {
            const guide = guides.find(g => g.id === activeGuide);
            return (
              <div className="bg-slate-50 border-2 border-red-200 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{guide.icon}</span>
                    <h4 className="font-heading font-extrabold text-lg text-slate-900">{guide.title}</h4>
                  </div>
                  <span className="px-2.5 py-1 bg-red-600 text-white font-extrabold text-[10px] rounded-full uppercase">
                    {guide.badge}
                  </span>
                </div>

                <ol className="space-y-3">
                  {guide.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                      <span className="w-6 h-6 rounded-full bg-red-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-xs font-bold text-slate-800 leading-relaxed mt-0.5">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })()}

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-100 p-4 text-center border-t border-slate-200 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-600">
            For critical life-threatening situations, dispatch an ambulance immediately.
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
