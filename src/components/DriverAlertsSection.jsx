import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import {
  Ambulance,
  ShieldAlert,
  PhoneCall,
  Navigation,
  CheckCircle2,
  User,
  Star,
  ShieldCheck,
  Power,
  AlertCircle,
  Phone,
  Volume2,
  VolumeX,
  Radio,
  MapPin,
  Clock,
  Activity,
  Zap,
  Plus,
  Lock
} from 'lucide-react';

export const DriverAlertsSection = () => {
  const {
    driverUser,
    isDriverAuthenticated,
    registerDriver,
    loginDriver,
    toggleDriverOnline,
    logoutDriver,
    openAuthModal
  } = useAuth();

  const { location } = useLocation();

  // Registration & Login Form State
  const [activeTab, setActiveTab] = useState('signup'); // 'signup' | 'login'
  const [driverName, setDriverName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleNo, setVehicleNo] = useState('');
  const [password, setPassword] = useState('123456');
  const [type, setType] = useState('ALS (Advanced Life Support)');
  const [equipment, setEquipment] = useState(['Defibrillator', 'Oxygen Cylinder', 'Stretcher']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sirenSound, setSirenSound] = useState(true);

  // Driver Emergency Alerts State
  const [incomingDispatches, setIncomingDispatches] = useState([]);
  const [activeRide, setActiveRide] = useState(null);

  const userLat = location?.lat || 28.6139;
  const userLng = location?.lng || 77.2090;

  const availableEquipmentOptions = [
    'Defibrillator',
    'Ventilator',
    'Portable ECMO',
    'Oxygen Cylinder',
    'AED (Automated External Defibrillator)',
    'Cardiac Monitor',
    'IV Medication Kit',
    'Infant Incubator',
    'Stretcher & Spinal Board'
  ];

  // Poll for emergency alerts when driver is online
  useEffect(() => {
    let interval;
    if (isDriverAuthenticated && driverUser?.isOnline !== false) {
      fetchDispatches();
      interval = setInterval(fetchDispatches, 4000);
    }
    return () => clearInterval(interval);
  }, [isDriverAuthenticated, driverUser?.isOnline]);

  const fetchDispatches = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/driver/dispatches');
      const data = await res.json();
      if (data.success && data.dispatches && data.dispatches.length > 0) {
        setIncomingDispatches(data.dispatches);
      }
    } catch (e) {
      // Mock emergency SOS alerts for demonstration if backend offline
      if (incomingDispatches.length === 0 && !activeRide) {
        setIncomingDispatches([
          {
            dispatchId: 'SOS-ALERT-' + Math.floor(100000 + Math.random() * 900000),
            emergencyNote: '🚨 CRITICAL CARDIAC WARNING - Severe chest pain, fainting & heavy sweating',
            contactPhone: '+1 (555) 998-1122',
            patientName: 'Sarah Jenkins (Emergency Resident)',
            userLocation: { lat: userLat + 0.005, lng: userLng + 0.004, address: 'Central Avenue, Sector 4 Block B' },
            distanceKm: 0.8,
            etaMinutes: 3,
            timestamp: new Date().toLocaleTimeString()
          },
          {
            dispatchId: 'SOS-ALERT-' + Math.floor(100000 + Math.random() * 900000),
            emergencyNote: '🚗 HIGH-SPEED ROAD ACCIDENT - Multiple injuries near Ring Road Flyover',
            contactPhone: '+1 (555) 443-8822',
            patientName: 'Highway Patrol Emergency Dispatcher',
            userLocation: { lat: userLat - 0.012, lng: userLng + 0.010, address: 'North Ring Road Exit 12' },
            distanceKm: 1.6,
            etaMinutes: 5,
            timestamp: new Date().toLocaleTimeString()
          }
        ]);
      }
    }
  };

  const handleEquipmentToggle = (item) => {
    if (equipment.includes(item)) {
      setEquipment(equipment.filter(e => e !== item));
    } else {
      setEquipment([...equipment, item]);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!driverName || !phone || !vehicleNo) {
      setError('Please fill in all required driver details.');
      return;
    }
    setError('');
    setLoading(true);

    const res = await registerDriver({
      driverName,
      phone,
      vehicleNo,
      password: password || '123456',
      type,
      equipment,
      lat: userLat,
      lng: userLng
    });

    setLoading(false);
    if (!res.success) {
      setError(res.message || 'Registration failed. Vehicle or Phone already exists.');
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!phone && !vehicleNo) {
      setError('Please enter your registered mobile phone or vehicle registration number.');
      return;
    }
    setError('');
    setLoading(true);

    const res = await loginDriver({
      identifier: vehicleNo || phone,
      phone,
      vehicleNo,
      password: password || '123456'
    });

    setLoading(false);
    if (!res.success) {
      setError(res.message || 'Driver login failed. Invalid credentials or vehicle number.');
    }
  };

  const handleAcceptRide = (dispatch) => {
    setActiveRide(dispatch);
    setIncomingDispatches(prev => prev.filter(d => d.dispatchId !== dispatch.dispatchId));
  };

  const handleCompleteRide = () => {
    alert('✅ Emergency Patient Transport Completed Successfully! Status reset to Available.');
    setActiveRide(null);
  };

  const handleSimulateNewAlert = () => {
    const newAlert = {
      dispatchId: 'SOS-ALERT-' + Math.floor(100000 + Math.random() * 900000),
      emergencyNote: '🫁 SEVERE RESPIRATORY DISTRESS - Low Oxygen levels (82%), Patient needs Immediate ALS Unit',
      contactPhone: '+1 (555) 778-9900',
      patientName: 'Resident SOS Signal',
      userLocation: { lat: userLat + 0.003, lng: userLng - 0.002, address: 'Greenwood Heights, Flat 402' },
      distanceKm: 0.5,
      etaMinutes: 2,
      timestamp: new Date().toLocaleTimeString()
    };
    setIncomingDispatches(prev => [newAlert, ...prev]);
  };

  return (
    <section id="driver-portal" className="py-16 bg-slate-950 text-white relative border-t-4 border-red-600">
      
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(#DC2626_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-700/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-800 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 text-red-500 font-extrabold text-xs uppercase tracking-widest mb-1.5">
              <Ambulance className="w-4 h-4 animate-bounce text-red-500" />
              <span>Ambulance Driver Emergency Command Center</span>
            </div>
            <h2 className="font-impact text-3xl sm:text-4xl text-white uppercase tracking-tight flex items-center gap-3">
              DRIVER EMERGENCY ALERTS TERMINAL
              <span className="text-xs font-mono font-bold px-3 py-1 bg-red-600 text-white rounded-full uppercase tracking-normal">
                LIVE SOS RADAR
              </span>
            </h2>
            <p className="text-sm text-slate-400 font-medium mt-1">
              Dedicated alert portal for verified ambulance drivers & paramedic partners to accept incoming emergency dispatch requests.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Sound Toggle */}
            <button
              onClick={() => setSirenSound(!sirenSound)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                sirenSound
                  ? 'bg-red-950/80 text-red-300 border-red-600/50'
                  : 'bg-slate-900 text-slate-400 border-slate-700'
              }`}
              title="Toggle audio siren notifications"
            >
              {sirenSound ? <Volume2 className="w-4 h-4 text-red-400 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
              <span>Siren Audio: {sirenSound ? 'ON' : 'MUTED'}</span>
            </button>

            {isDriverAuthenticated && (
              <button
                onClick={handleSimulateNewAlert}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-400 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4" /> Simulate Test SOS Alert
              </button>
            )}
          </div>
        </div>

        {/* MAIN BODY: AUTHENTICATED DASHBOARD VS LOGIN/SIGNUP FORM */}
        {isDriverAuthenticated ? (
          <div className="space-y-8">

            {/* Status & Driver Header Bar */}
            <div className="grid md:grid-cols-12 gap-6 items-center bg-slate-900 border-2 border-slate-800 p-6 rounded-3xl shadow-2xl">
              
              {/* Left: Driver Details */}
              <div className="md:col-span-7 flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-red-600/20 border-2 border-red-500/40 flex items-center justify-center font-bold text-3xl shrink-0">
                  🚑
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-extrabold text-xl text-white">
                      {driverUser.driverName}
                    </h3>
                    <span className="px-2.5 py-0.5 bg-amber-400/10 border border-amber-400/30 text-amber-400 font-bold text-xs rounded-md flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {driverUser.rating || 5.0}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    Vehicle Reg: <strong className="text-white font-mono">{driverUser.vehicleNo}</strong> | Type: <strong className="text-red-400">{driverUser.type}</strong>
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(driverUser.equipment || ['Defibrillator', 'Oxygen Cylinder']).map((eq, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] rounded border border-slate-700">
                        ✓ {eq}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Driver Availability Controller */}
              <div className="md:col-span-5 flex flex-col sm:flex-row items-center justify-end gap-4 border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-6">
                <div className="text-center sm:text-right">
                  <span className="text-xs font-extrabold text-slate-400 block uppercase tracking-wider">ON-CALL STATUS</span>
                  <span className={`text-sm font-black uppercase flex items-center justify-center sm:justify-end gap-1.5 ${
                    driverUser.isOnline !== false ? 'text-emerald-400' : 'text-slate-400'
                  }`}>
                    <span className={`w-2.5 h-2.5 rounded-full ${driverUser.isOnline !== false ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'}`}></span>
                    {driverUser.isOnline !== false ? 'ONLINE & SCANNING' : 'OFFLINE'}
                  </span>
                </div>

                <button
                  onClick={() => toggleDriverOnline(driverUser.isOnline === false)}
                  className={`w-full sm:w-auto px-5 py-3 rounded-2xl font-black text-xs shadow-xl flex items-center justify-center gap-2 transition-all ${
                    driverUser.isOnline !== false
                      ? 'bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  <Power className="w-4 h-4" />
                  <span>{driverUser.isOnline !== false ? 'GO OFFLINE' : 'GO ONLINE NOW'}</span>
                </button>

                <button
                  onClick={logoutDriver}
                  className="p-3 bg-slate-950 hover:bg-red-950 text-slate-400 hover:text-red-400 rounded-2xl border border-slate-800 transition-colors text-xs font-bold"
                  title="Logout Driver Account"
                >
                  Logout
                </button>
              </div>

            </div>

            {/* ACTIVE RIDE HUD (If driver accepted an alert) */}
            {activeRide && (
              <div className="bg-gradient-to-r from-red-950 via-slate-900 to-slate-950 border-2 border-red-500 rounded-3xl p-6 space-y-6 shadow-2xl animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <span className="px-3.5 py-1.5 bg-red-600 text-white text-xs font-black rounded-full uppercase flex items-center gap-2 animate-pulse shadow-lg">
                    <ShieldAlert className="w-4 h-4" /> 🚨 ACTIVE EMERGENCY SOS DISPATCH IN PROGRESS
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center text-2xl font-bold">
                      🚑
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xl text-white">
                        Patient Emergency SOS: {activeRide.patientName || 'Emergency Caller'}
                      </h4>
                      <p className="text-xs text-amber-400 font-mono font-extrabold">
                        ESTIMATED RESPONSE ETA: {activeRide.etaMinutes || 3} MINS TO PICKUP GPS
                      </p>
                    </div>
                  </div>

                  <p className="text-base font-bold text-white bg-black/40 p-4 rounded-2xl border border-red-500/30">
                    {activeRide.emergencyNote}
                  </p>

                  <p className="text-xs text-slate-300 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-red-400 shrink-0" />
                    Pickup Location Address: <strong className="text-white font-medium">{activeRide.userLocation?.address || 'Current Patient GPS Position'}</strong>
                  </p>
                </div>

                {/* Progress Steps */}
                <div className="grid sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-xs font-bold text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>1. Dispatch Accepted</span>
                  </div>
                  <div className="p-3 bg-red-950/80 border border-red-500/50 rounded-xl text-xs font-bold text-red-200 flex items-center gap-2 animate-pulse">
                    <Activity className="w-4 h-4 text-red-400 shrink-0" />
                    <span>2. GPS Siren Navigation Active</span>
                  </div>
                  <div className="p-3 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-slate-400 flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>3. Patient Picked Up</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="pt-3 flex flex-wrap items-center gap-4 border-t border-slate-800">
                  <a
                    href={`tel:${activeRide.contactPhone}`}
                    className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-2xl shadow-xl flex items-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" /> Call Patient ({activeRide.contactPhone})
                  </a>

                  <button
                    onClick={handleCompleteRide}
                    className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-black rounded-2xl shadow-xl flex items-center gap-2 ml-auto"
                  >
                    <CheckCircle2 className="w-4 h-4" /> MARK ARRIVED & COMPLETE TRANSPORT
                  </button>
                </div>
              </div>
            )}

            {/* REAL-TIME EMERGENCY ALERTS RADAR FEED */}
            {!activeRide && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-extrabold text-red-400 uppercase tracking-wider flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" /> Live Incoming SOS Emergency Alerts ({incomingDispatches.length})
                  </h3>
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-emerald-400 animate-ping" /> Scanning GPS Area Radius (5 KM)...
                  </span>
                </div>

                {incomingDispatches.length === 0 ? (
                  <div className="bg-slate-900 border-2 border-dashed border-slate-800 p-12 rounded-3xl text-center space-y-3">
                    <div className="w-16 h-16 rounded-full bg-slate-950 text-slate-600 flex items-center justify-center mx-auto text-3xl font-bold border border-slate-800">
                      📡
                    </div>
                    <h4 className="text-base font-bold text-white">No Active SOS Emergency Alerts In Your Radar</h4>
                    <p className="text-xs text-slate-400 max-w-md mx-auto">
                      Keep your status <strong>ONLINE</strong>. As soon as a nearby resident triggers an SOS ambulance dispatch, the alert beacon will trigger here with full location and phone details.
                    </p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {incomingDispatches.map((dispatch) => (
                      <div
                        key={dispatch.dispatchId}
                        className="bg-slate-900 border-2 border-red-600/70 p-6 rounded-3xl space-y-4 shadow-2xl hover:border-red-500 transition-all relative overflow-hidden group"
                      >
                        {/* Top Ribbon */}
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                          <span className="px-3 py-1 bg-red-600 text-white text-[11px] font-black rounded-lg uppercase flex items-center gap-1.5 shadow animate-pulse">
                            🚨 SOS EMERGENCY ALERT
                          </span>
                          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-600/30">
                            ⚡ {dispatch.distanceKm} KM Away (ETA {dispatch.etaMinutes} Mins)
                          </span>
                        </div>

                        {/* Condition & Info */}
                        <div>
                          <p className="text-base font-extrabold text-white group-hover:text-red-400 transition-colors">
                            {dispatch.emergencyNote}
                          </p>
                          <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-2 font-mono">
                            <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                            <span>GPS: {dispatch.userLocation?.address || 'Near Resident Location'}</span>
                          </p>
                        </div>

                        {/* Contact & Dispatch Action */}
                        <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">Patient Contact</span>
                            <span className="text-xs font-mono font-bold text-slate-200">{dispatch.contactPhone}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setIncomingDispatches(prev => prev.filter(d => d.dispatchId !== dispatch.dispatchId))}
                              className="px-3 py-2 bg-slate-950 hover:bg-slate-800 text-slate-400 text-xs font-bold rounded-xl border border-slate-800"
                            >
                              Decline
                            </button>

                            <button
                              onClick={() => handleAcceptRide(dispatch)}
                              className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-black rounded-xl shadow-xl flex items-center gap-1.5 animate-bounce-short"
                            >
                              ACCEPT SOS DISPATCH
                            </button>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        ) : (
          /* UNAUTHENTICATED DRIVER FORM (REGISTER OR LOGIN) */
          <div className="max-w-2xl mx-auto bg-slate-900 border-2 border-red-600/40 p-8 rounded-3xl shadow-2xl space-y-6">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-white text-red-700 flex items-center justify-center font-bold text-3xl mx-auto shadow-lg border-2 border-red-300">
                🚑
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-white">
                Ambulance Driver & Paramedic Partner Access
              </h3>
              <p className="text-xs text-slate-400">
                Sign in or register your vehicle to start receiving real-time emergency SOS alerts from residents.
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="grid grid-cols-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs font-black">
              <button
                onClick={() => { setActiveTab('signup'); setError(''); }}
                className={`py-3 rounded-xl transition-all ${
                  activeTab === 'signup' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                }`}
              >
                🚑 Register New Ambulance Vehicle
              </button>
              <button
                onClick={() => { setActiveTab('login'); setError(''); }}
                className={`py-3 rounded-xl transition-all ${
                  activeTab === 'login' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                }`}
              >
                🔑 Existing Driver Partner Sign In
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-950/80 border border-red-600 text-red-300 text-xs font-bold rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {activeTab === 'signup' ? (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Driver Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Captain David Vance"
                      value={driverName}
                      onChange={e => setDriverName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Mobile Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="+1 (555) 998-1122"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Ambulance Vehicle Registration No *
                    </label>
                    <div className="relative">
                      <Ambulance className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. EMRG-8892"
                        value={vehicleNo}
                        onChange={e => setVehicleNo(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm font-mono text-white uppercase focus:outline-none focus:ring-2 focus:ring-red-600"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Driver Security PIN / Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      placeholder="Default PIN: 123456"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Ambulance Category *
                  </label>
                  <select
                    value={type}
                    onChange={e => setType(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                  >
                    <option value="ALS (Advanced Life Support)">ALS (Advanced Life Support)</option>
                    <option value="BLS (Basic Life Support)">BLS (Basic Life Support)</option>
                    <option value="ICU Mobile Unit">ICU Mobile Unit</option>
                    <option value="Neonatal / Pediatric ALS">Neonatal / Pediatric ALS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Onboard ICU Medical Equipment Available:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto p-3 bg-slate-950 border border-slate-800 rounded-xl">
                    {availableEquipmentOptions.map((opt, i) => (
                      <label key={i} className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer hover:text-white">
                        <input
                          type="checkbox"
                          checked={equipment.includes(opt)}
                          onChange={() => handleEquipmentToggle(opt)}
                          className="rounded border-slate-700 text-red-600 focus:ring-red-600 bg-slate-900"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-xl font-black text-sm shadow-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <span>Registering Driver Partner...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      <span>REGISTER VEHICLE & SAVE TO DATABASE</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Registered Phone Number or Vehicle No *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. +1 (555) 019-2831 or EMRG-8892"
                      value={vehicleNo || phone}
                      onChange={e => {
                        setVehicleNo(e.target.value);
                        setPhone(e.target.value);
                      }}
                      className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Security PIN / Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      placeholder="Enter PIN (Default: 123456)"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-xl font-black text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
                >
                  {loading ? <span>Authenticating with Database...</span> : <span>VERIFY & SIGN IN TO DRIVER TERMINAL</span>}
                </button>
              </form>
            )}

            <div className="pt-2 text-center border-t border-slate-800">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="text-xs font-bold text-red-400 hover:underline"
              >
                Need Resident/Patient Login instead? Click here for Patient Login
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
