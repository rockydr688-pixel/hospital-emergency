import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { ShieldAlert, Navigation, PhoneCall, Bot, Ambulance, Building2, Flame, HeartPulse, Activity, Zap, CheckCircle2, ArrowRight, MapPin, Search, X } from 'lucide-react';

export const HeroSection = ({ onSelectEmergency, onQuickDispatch, onOpenChatbot }) => {
  const { user, openAuthModal, isAuthenticated } = useAuth();
  const { location, detectLocation, setManualLocation } = useLocation();
  const [sosTriggered, setSosTriggered] = useState(false);
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);

  const emergencyCategories = [
    { id: 'Cardiac', label: 'Heart Attack / Cardiac', icon: '🫀', desc: 'Chest Pain, Palpitations, Arrest', priority: 'CRITICAL' },
    { id: 'Trauma', label: 'Road Accident & Trauma', icon: '🚑', desc: 'Severe Bleeding, Fractures, Wounds', priority: 'CRITICAL' },
    { id: 'ICU', label: 'Severe Breathing Crisis', icon: '🫁', desc: 'Asthma, Oxygen Drop, Choking', priority: 'CRITICAL' },
    { id: 'Neurology', label: 'Stroke & Seizures (FAST)', icon: '🧠', desc: 'Face Numbness, Speech Loss', priority: 'CRITICAL' },
    { id: 'Burns', label: 'Burn & Chemical Injury', icon: '🔥', desc: 'Thermal Burn, Chemical Scald', priority: 'URGENT' },
    { id: 'Pediatrics', label: 'Child Emergency', icon: '👶', desc: 'High Fever, Infant Distress', priority: 'URGENT' },
  ];

  const presetCities = [
    { name: 'New Delhi, India', lat: 28.6139, lng: 77.2090 },
    { name: 'Mumbai, India', lat: 19.0760, lng: 72.8777 },
    { name: 'New York, USA', lat: 40.7128, lng: -74.0060 },
    { name: 'London, UK', lat: 51.5074, lng: -0.1278 },
    { name: 'San Francisco, USA', lat: 37.7749, lng: -122.4194 },
    { name: 'Tokyo, Japan', lat: 35.6762, lng: 139.6503 }
  ];

  const handleSosClick = () => {
    setSosTriggered(true);
    onQuickDispatch();
  };

  const handleSearchLocation = async (e) => {
    e.preventDefault();
    if (!manualInput.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(manualInput)}&limit=5`);
      const data = await res.json();
      setSearchResults(data);
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectSearchResult = (result) => {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    setManualLocation(lat, lng, result.display_name.split(',').slice(0, 2).join(','), result.display_name.split(',')[0]);
    setManualModalOpen(false);
    setManualInput('');
    setSearchResults([]);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white border-b-4 border-red-600">
      
      {/* Background Red Dynamic Glow & Grid Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(#DC2626_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-800/30 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 relative z-10">
        
        {/* Top Announcement Bar */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/20 border border-red-500/40 text-red-300 text-xs font-bold mb-6 animate-pulse-fast">
          <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
          <span>INSTANT EMERGENCY RESPONSE ACTIVATED • RESPONSE TIME UNDER 5 MINUTES</span>
        </div>

        {/* Hero Main Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Headlines & SOS Trigger */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-impact text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
              CRITICAL MEDICAL ASSISTANCE <span className="text-red-500 underline decoration-red-600/80 decoration-4">IN SECONDS</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-medium max-w-2xl leading-relaxed">
              Find the nearest specialized hospital with real-time bed & ICU availability, dispatch GPS-tracked ambulances with driver contact info, and get instant AI symptom triage.
            </p>

            {/* GPS Detector Bar */}
            <div className="bg-slate-800/90 border-2 border-red-600/40 p-3 rounded-2xl flex flex-col sm:flex-row items-center gap-3 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 w-full sm:w-auto shrink-0 pl-2">
                <Navigation className={`w-4 h-4 text-red-500 ${location.loading ? 'animate-spin' : 'animate-spin-slow'}`} />
                <span>LOCATION:</span>
              </div>

              <div className="flex-1 bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-700 text-xs font-mono flex items-center justify-between gap-2 overflow-hidden w-full">
                <span className="text-emerald-400 truncate font-semibold">
                  {location.loading ? 'Detecting your location...' : (location.isGps ? `📍 GPS: ${location.address}` : (location.isIp ? `🌐 IP: ${location.address}` : location.address))}
                </span>
                {location.isGps && (
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded font-extrabold border border-emerald-500/30 uppercase shrink-0">
                    Live GPS
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                <button
                  onClick={() => detectLocation()}
                  disabled={location.loading}
                  className="flex-1 sm:flex-initial px-4 py-2.5 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  title="Detect live GPS or IP location"
                >
                  {location.loading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Detect GPS</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setManualModalOpen(true)}
                  className="px-3 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-xs rounded-xl border border-slate-600 transition-all flex items-center gap-1 shrink-0"
                  title="Manually set city or area"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>Set City</span>
                </button>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleSosClick}
                className="px-8 py-4 bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-impact text-xl tracking-wider uppercase rounded-2xl shadow-2xl shadow-red-600/50 hover:scale-105 active:scale-95 transition-all border-2 border-red-400 flex items-center gap-3 animate-beacon"
              >
                <ShieldAlert className="w-7 h-7 text-white" />
                <span>🚨 1-TAP EMERGENCY SOS DISPATCH</span>
              </button>

              <button
                onClick={onOpenChatbot}
                className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-sm rounded-2xl border-2 border-slate-600 hover:border-red-500 shadow-lg flex items-center gap-2.5 transition-all"
              >
                <Bot className="w-5 h-5 text-red-400" />
                <span>AI Symptom Triage</span>
              </button>
            </div>

            {/* User Login Warning / Status Badge */}
            {!isAuthenticated && (
              <div className="bg-red-950/60 border border-red-600/40 rounded-xl p-3.5 flex items-center justify-between gap-3 text-xs text-red-200">
                <div className="flex items-center gap-2 font-medium">
                  <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                  <span>Not signed in? Register to save your medical history & emergency contacts.</span>
                </div>
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-xs shrink-0 underline"
                >
                  Sign In Now
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Emergency Category Selector Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 border-2 border-red-600/50 rounded-3xl p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-white uppercase tracking-wider flex items-center gap-2">
                    <Activity className="w-5 h-5 text-red-500" />
                    Select Emergency Category
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">
                    Filter nearest specialized hospitals instantly
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 bg-red-600 text-white rounded-full uppercase">
                  24/7 Live
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {emergencyCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => onSelectEmergency(cat.id)}
                    className="p-3.5 bg-slate-800/80 hover:bg-red-600/20 border border-slate-700 hover:border-red-500 rounded-2xl text-left transition-all group flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                        cat.priority === 'CRITICAL' ? 'bg-red-600/30 text-red-300 border border-red-500/30' : 'bg-amber-600/30 text-amber-300'
                      }`}>
                        {cat.priority}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white group-hover:text-red-400 transition-colors">
                        {cat.label}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                        {cat.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 120+ ER Hospitals Synced
                </span>
                <span className="flex items-center gap-1 text-slate-300">
                  <Ambulance className="w-4 h-4 text-red-400" /> 450+ Ambulances Active
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Manual Location Selection Modal */}
      {manualModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-slate-700 rounded-3xl p-6 max-w-lg w-full shadow-2xl relative">
            <button
              onClick={() => setManualModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-500" />
              Set Your Emergency Location
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Type your city or area to manually center emergency maps & calculate distances.
            </p>

            <form onSubmit={handleSearchLocation} className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Search city, neighborhood, or postal code..."
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
              />
              <button
                type="submit"
                disabled={searching}
                className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 shrink-0"
              >
                {searching ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Search className="w-4 h-4" />}
                <span>Search</span>
              </button>
            </form>

            {searchResults.length > 0 && (
              <div className="mb-4 bg-slate-800 rounded-xl overflow-hidden divide-y divide-slate-700 max-h-48 overflow-y-auto">
                {searchResults.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectSearchResult(res)}
                    className="w-full text-left p-3 hover:bg-slate-700/80 text-xs text-slate-200 transition-colors flex items-start gap-2"
                  >
                    <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span className="truncate">{res.display_name}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="pt-2 border-t border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Quick Select Major Cities
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {presetCities.map((city, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setManualLocation(city.lat, city.lng, city.name, city.name.split(',')[0]);
                      setManualModalOpen(false);
                    }}
                    className="px-3 py-2 bg-slate-800 hover:bg-red-600/30 hover:border-red-500 border border-slate-700 rounded-xl text-xs text-slate-300 font-medium transition-all text-center"
                  >
                    {city.name.split(',')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
