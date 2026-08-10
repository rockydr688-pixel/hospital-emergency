import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HospitalLocator } from './components/HospitalLocator';
import { AmbulanceTracker } from './components/AmbulanceTracker';
import { DriverAlertsSection } from './components/DriverAlertsSection';
import { SymptomChatbot } from './components/SymptomChatbot';
import { AuthModal } from './components/AuthModal';
import { DriverPortalModal } from './components/DriverPortalModal';
import { EmergencyFirstAidModal } from './components/EmergencyFirstAidModal';
import { Footer } from './components/Footer';
import { ShieldAlert, Bot, Ambulance, PhoneCall, CheckCircle2, X } from 'lucide-react';

function MainAppContent() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedEmergencyCategory, setSelectedEmergencyCategory] = useState('All');
  const [firstAidModalOpen, setFirstAidModalOpen] = useState(false);
  const [toastNotification, setToastNotification] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToastNotification({ msg, type });
    setTimeout(() => setToastNotification(null), 5000);
  };

  const handleSelectEmergencyCategory = (catId) => {
    setSelectedEmergencyCategory(catId);
    setActiveSection('hospitals');
    const elem = document.getElementById('hospitals');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickDispatch = () => {
    setActiveSection('ambulances');
    showToast('🚨 Emergency Dispatch Signal Sent! Select your preferred nearby ambulance below.', 'danger');
    const elem = document.getElementById('ambulances');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenChatbot = () => {
    setActiveSection('chatbot');
    const elem = document.getElementById('chatbot');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-red-600 selection:text-white">
      
      {/* Navbar */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenFirstAid={() => setFirstAidModalOpen(true)}
      />

      {/* Toast Notification Banner */}
      {toastNotification && (
        <div className="fixed top-24 right-4 z-50 max-w-md bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border-2 border-red-600 flex items-center justify-between gap-3 animate-bounce">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" />
            <span className="text-xs font-bold">{toastNotification.msg}</span>
          </div>
          <button onClick={() => setToastNotification(null)} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* 1. Hero & Emergency Triage Section */}
        <HeroSection
          onSelectEmergency={handleSelectEmergencyCategory}
          onQuickDispatch={handleQuickDispatch}
          onOpenChatbot={handleOpenChatbot}
        />

        {/* 2. Nearby Emergency Hospital Locator & Map Directions */}
        <HospitalLocator
          selectedEmergencyCategory={selectedEmergencyCategory}
          setSelectedEmergencyCategory={setSelectedEmergencyCategory}
        />

        {/* 3. Nearest Ambulance Locator & Live Driver Contacts */}
        <AmbulanceTracker
          onDispatchCompleted={() => showToast('✅ Ambulance has arrived at your location!', 'success')}
        />

        {/* 4. Dedicated Ambulance Driver Emergency Alerts Radar */}
        <DriverAlertsSection />

        {/* 5. AI Symptom Triage Chatbot */}
        <SymptomChatbot
          onSelectCategory={handleSelectEmergencyCategory}
          onQuickDispatch={handleQuickDispatch}
        />

      </main>

      {/* Floating Emergency Action Bar (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button
          onClick={handleOpenChatbot}
          className="w-14 h-14 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-2xl border-2 border-red-500 flex items-center justify-center font-bold hover:scale-110 active:scale-95 transition-all group relative"
          title="AI Symptom Checker"
        >
          <Bot className="w-7 h-7 text-red-400 group-hover:rotate-12 transition-transform" />
          <span className="absolute right-16 top-3 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700">
            Ask AI Symptoms
          </span>
        </button>

        <button
          onClick={handleQuickDispatch}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-2xl shadow-red-600/60 border-2 border-white flex items-center justify-center font-bold hover:scale-110 active:scale-95 transition-all animate-beacon group relative"
          title="1-Tap SOS Ambulance Dispatch"
        >
          <ShieldAlert className="w-8 h-8 text-white" />
          <span className="absolute right-18 top-4 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
            🚨 1-TAP SOS DISPATCH
          </span>
        </button>
      </div>

      {/* Authentication Modal */}
      <AuthModal />

      {/* Ambulance Driver Partner Portal Modal */}
      <DriverPortalModal />

      {/* First Aid Protocol Modal */}
      <EmergencyFirstAidModal
        isOpen={firstAidModalOpen}
        onClose={() => setFirstAidModalOpen(false)}
      />

      {/* Footer */}
      <Footer
        setActiveSection={setActiveSection}
        onOpenFirstAid={() => setFirstAidModalOpen(true)}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <MainAppContent />
      </LocationProvider>
    </AuthProvider>
  );
}
