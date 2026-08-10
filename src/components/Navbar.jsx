import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { ShieldAlert, Ambulance, Building2, Bot, PhoneCall, UserCheck, LogOut, Menu, X, HeartPulse, Crosshair, MapPin } from 'lucide-react';

export const Navbar = ({ activeSection, setActiveSection, onOpenFirstAid }) => {
  const { user, isAuthenticated, logout, openAuthModal, openDriverPortal, isDriverAuthenticated, driverUser } = useAuth();
  const { location, detectLocation } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home / SOS', icon: ShieldAlert },
    { id: 'hospitals', label: 'Nearby ER Hospitals', icon: Building2 },
    { id: 'ambulances', label: 'Nearest Ambulances', icon: Ambulance },
    { id: 'driver-portal', label: 'Driver Alerts Radar', icon: Ambulance },
    { id: 'chatbot', label: 'AI Symptom Checker', icon: Bot }
  ];

  const handleNavClick = (itemId) => {
    setActiveSection(itemId);
    const elem = document.getElementById(itemId);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-xl">
      {/* Top Emergency Hotline Ribbon */}
      <div className="bg-slate-950 text-white text-xs py-1.5 px-4 flex justify-between items-center border-b border-red-600/40">
        <div className="flex items-center gap-3 font-semibold">
          <span className="flex items-center gap-1.5 text-red-500">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping inline-block"></span>
            <span className="font-extrabold uppercase tracking-wider">Live SOS Ticker:</span>
          </span>
          <span className="hidden sm:inline text-slate-300">
            Avg Emergency Response Time: <strong className="text-white">4.8 Mins</strong>
          </span>

          <button
            onClick={() => detectLocation()}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 px-2.5 py-0.5 rounded-full text-[11px] text-emerald-400 font-mono transition-all"
            title="Click to re-detect location"
          >
            <Crosshair className={`w-3 h-3 text-red-400 ${location.loading ? 'animate-spin' : ''}`} />
            <span className="truncate max-w-[160px]">
              {location.loading ? 'Locating...' : (location.city || 'Detect GPS')}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <button
            onClick={onOpenFirstAid}
            className="flex items-center gap-1 text-red-400 hover:text-white font-bold transition-colors"
          >
            <HeartPulse className="w-3.5 h-3.5" />
            <span>First-Aid Guide</span>
          </button>
          <span className="text-slate-700">|</span>
          <a
            href="tel:911"
            className="flex items-center gap-1 text-white bg-red-600 hover:bg-red-700 font-extrabold px-2.5 py-0.5 rounded-full transition-all"
          >
            <PhoneCall className="w-3 h-3" />
            <span>Emergency 911 / 102</span>
          </a>
        </div>
      </div>

      {/* Main High-Contrast Navbar */}
      <nav className="bg-gradient-to-r from-red-800 via-red-700 to-red-900 text-white border-b-2 border-red-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('hero')}>
              <div className="w-12 h-12 rounded-2xl bg-white text-red-700 flex items-center justify-center font-heading font-black text-2xl shadow-lg shadow-black/20 border-2 border-red-200">
                🚑
              </div>
              <div>
                <span className="font-impact text-2xl sm:text-3xl tracking-wide uppercase text-white flex items-center gap-1">
                  PULSERESCUE <span className="text-red-300 font-extrabold text-sm px-2 py-0.5 bg-black/30 rounded-md border border-white/20">AI</span>
                </span>
                <p className="text-[11px] text-red-100 font-semibold tracking-wider uppercase">
                  24/7 Emergency Hospital & Ambulance Network
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold tracking-wide flex items-center gap-1.5 transition-all ${
                      isActive
                        ? 'bg-white text-red-700 shadow-md transform scale-105'
                        : 'text-white/90 hover:bg-black/20 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Auth / Driver Partner Profile Area */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => {
                  openDriverPortal();
                  handleNavClick('driver-portal');
                }}
                className="bg-slate-950/80 hover:bg-slate-900 text-white border border-red-400/50 font-extrabold text-xs px-3.5 py-2.5 rounded-xl shadow-lg transition-all flex items-center gap-2"
                title="Ambulance Driver Signup & Live Emergency Alerts Terminal"
              >
                <Ambulance className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>{isDriverAuthenticated ? `Driver: ${driverUser?.vehicleNo}` : 'Ambulance Driver Section'}</span>
              </button>

              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdown(!profileDropdown)}
                    className="flex items-center gap-2 bg-black/30 hover:bg-black/50 border border-white/30 px-3.5 py-2 rounded-xl transition-all"
                  >
                    <div className="w-8 h-8 rounded-full bg-red-600 text-white font-bold flex items-center justify-center border border-white/40">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        user.name?.charAt(0).toUpperCase() || 'U'
                      )}
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-extrabold leading-tight text-white">{user.name}</p>
                      <p className="text-[10px] font-semibold text-red-200 uppercase">{user.bloodGroup || 'Resident Logged In'}</p>
                    </div>
                  </button>

                  {/* Dropdown menu */}
                  {profileDropdown && (
                    <div className="absolute right-0 mt-2 w-56 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 py-2 z-50 animate-fade-in">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-xs text-slate-500 font-semibold">Signed in as Resident</p>
                        <p className="text-sm font-bold text-slate-900 truncate">{user.email || user.phone}</p>
                        {user.bloodGroup && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold text-[10px] rounded">
                            Blood Group: {user.bloodGroup}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          setProfileDropdown(false);
                          handleNavClick('chatbot');
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <Bot className="w-4 h-4 text-red-600" />
                        AI Medical Consultation
                      </button>

                      <button
                        onClick={() => {
                          setProfileDropdown(false);
                          logout();
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2 border-t border-slate-100"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out Resident Account
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => openAuthModal('login')}
                  className="bg-white hover:bg-red-50 text-red-700 font-black text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border-2 border-white"
                >
                  <UserCheck className="w-4 h-4 text-red-600" />
                  <span>Patient Login</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white bg-black/20 rounded-xl hover:bg-black/40"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-red-900 border-t border-white/20 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full p-3 rounded-xl text-left text-sm font-bold flex items-center gap-3 ${
                    activeSection === item.id ? 'bg-white text-red-700' : 'text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-3 border-t border-white/20">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full p-3 bg-black/30 text-white rounded-xl text-sm font-bold flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4 text-red-400" /> Sign Out ({user.name})
                </button>
              ) : (
                <button
                  onClick={() => {
                    openAuthModal('login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full p-3 bg-white text-red-700 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-5 h-5" /> Sign In / Create Account
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
