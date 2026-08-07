import React, { useState, useEffect } from 'react';
import { Ambulance, PhoneCall, ShieldAlert, Navigation, User, Star, CheckCircle2, Clock, Activity, Zap, Check, AlertTriangle, MapPin } from 'lucide-react';
import { useLocation, calculateDistanceKm } from '../context/LocationContext';

export const AmbulanceTracker = ({ onDispatchCompleted }) => {
  const { location, detectLocation } = useLocation();
  const [ambulances, setAmbulances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dispatchedAmbulance, setDispatchedAmbulance] = useState(null);
  const [dispatchStatus, setDispatchStatus] = useState(null); // 'DISPATCHING' | 'EN_ROUTE' | 'ARRIVED'
  const [trackingEta, setTrackingEta] = useState(3);
  const [emergencyNotes, setEmergencyNotes] = useState('');

  const userLat = location?.lat || 28.6139;
  const userLng = location?.lng || 77.2090;

  useEffect(() => {
    fetchAmbulances();
  }, [userLat, userLng]);

  const fetchAmbulances = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/ambulances');
      const data = await res.json();
      if (data.success) {
        const withDist = data.data.map(amb => {
          const ambLat = amb.lat || (userLat + (Math.random() * 0.03 - 0.015));
          const ambLng = amb.lng || (userLng + (Math.random() * 0.03 - 0.015));
          const d = calculateDistanceKm(userLat, userLng, ambLat, ambLng);
          return {
            ...amb,
            distanceKm: d,
            etaMinutes: Math.max(2, Math.round(d * 2.2 + 1))
          };
        }).sort((a, b) => a.distanceKm - b.distanceKm);
        setAmbulances(withDist);
      }
    } catch (err) {
      // Local fallback
      const mockAmbulances = [
        {
          id: 'amb-101',
          driverName: 'Robert Vance',
          phone: '+1 (555) 019-2831',
          vehicleNo: 'EMRG-8892',
          type: 'ALS (Advanced Life Support)',
          typeCode: 'ALS',
          equipment: ['Defibrillator', 'Ventilator', 'Cardiac Monitor', 'IV Medication'],
          lat: userLat + 0.008,
          lng: userLng + 0.006,
          status: 'AVAILABLE',
          rating: 4.9,
          totalTrips: 412
        },
        {
          id: 'amb-102',
          driverName: 'Sarah Jenkins (Paramedic Lead)',
          phone: '+1 (555) 014-9920',
          vehicleNo: 'EMRG-3410',
          type: 'ICU Mobile Unit',
          typeCode: 'ICU',
          equipment: ['Advanced Resuscitation', 'Portable ECMO', 'Infusion Pumps'],
          lat: userLat + 0.014,
          lng: userLng - 0.009,
          status: 'AVAILABLE',
          rating: 5.0,
          totalTrips: 630
        },
        {
          id: 'amb-103',
          driverName: 'Michael Chang',
          phone: '+1 (555) 018-7743',
          vehicleNo: 'EMRG-5104',
          type: 'BLS (Basic Life Support)',
          typeCode: 'BLS',
          equipment: ['Oxygen Cylinder', 'Stretcher', 'AED', 'First Aid Kit'],
          lat: userLat - 0.012,
          lng: userLng + 0.015,
          status: 'AVAILABLE',
          rating: 4.8,
          totalTrips: 280
        },
        {
          id: 'amb-104',
          driverName: 'David Miller',
          phone: '+1 (555) 012-3391',
          vehicleNo: 'EMRG-9021',
          type: 'Neonatal / Pediatric ALS',
          typeCode: 'PEDIATRIC',
          equipment: ['Infant Incubator', 'Pediatric Ventilator', 'Specialized Monitoring'],
          lat: userLat + 0.022,
          lng: userLng - 0.020,
          status: 'AVAILABLE',
          rating: 4.9,
          totalTrips: 345
        }
      ];

      const withDist = mockAmbulances.map(amb => {
        const d = calculateDistanceKm(userLat, userLng, amb.lat, amb.lng);
        return {
          ...amb,
          distanceKm: d,
          etaMinutes: Math.max(2, Math.round(d * 2.2 + 1))
        };
      }).sort((a, b) => a.distanceKm - b.distanceKm);

      setAmbulances(withDist);
    } finally {
      setLoading(false);
    }
  };

  const handleDispatch = async (amb) => {
    setDispatchedAmbulance(amb);
    setDispatchStatus('DISPATCHING');
    setTrackingEta(amb.etaMinutes);

    try {
      await fetch('http://localhost:5000/api/dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ambulanceId: amb.id,
          emergencyNote: emergencyNotes || 'Immediate Emergency Transport'
        })
      });
    } catch (e) {
      // ignore
    }

    // Simulate dispatch progress steps
    setTimeout(() => {
      setDispatchStatus('EN_ROUTE');
    }, 1500);

    // Count down ETA
    const timer = setInterval(() => {
      setTrackingEta((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setDispatchStatus('ARRIVED');
          if (onDispatchCompleted) onDispatchCompleted();
          return 0;
        }
        return prev - 1;
      });
    }, 3000);
  };

  return (
    <section id="ambulances" className="py-12 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-slate-800 pb-4 gap-4">
          <div>
            <div className="flex items-center gap-2 text-red-500 font-extrabold text-xs uppercase tracking-widest mb-1">
              <Ambulance className="w-4 h-4 animate-bounce" />
              <span>Real-Time Nearest Paramedic Fleet Radar</span>
            </div>
            <h2 className="font-impact text-3xl sm:text-4xl text-white uppercase tracking-tight">
              NEAREST AMBULANCES & DRIVER CONTACTS
            </h2>
            <p className="text-sm text-slate-300 font-medium mt-1">
              Connect directly with verified emergency ambulance drivers & paramedics stationed near your GPS position.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-red-950/60 border border-red-600/50 px-4 py-2 rounded-2xl text-xs text-red-300 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
            <span>4 Ambulances Radar Stationed Within 3 KM</span>
          </div>
        </div>

        {/* Live Dispatch Tracking Overlay Modal (if active) */}
        {dispatchedAmbulance && (
          <div className="mb-10 p-6 bg-gradient-to-r from-red-950 via-slate-900 to-red-950 rounded-3xl border-2 border-red-600 shadow-2xl relative overflow-hidden animate-fade-in">
            <div className="absolute top-0 right-0 p-4">
              <span className="px-3 py-1 bg-red-600 text-white font-extrabold text-xs uppercase rounded-full animate-pulse">
                {dispatchStatus === 'DISPATCHING' && '📡 CONTACTING PARAMEDIC...'}
                {dispatchStatus === 'EN_ROUTE' && '🚨 AMBULANCE EN ROUTE'}
                {dispatchStatus === 'ARRIVED' && '✅ AMBULANCE ARRIVED AT LOCATION'}
              </span>
            </div>

            <div className="grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center font-bold text-2xl border-2 border-white/30 shadow-lg">
                    🚑
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-white">
                      Ambulance Vehicle: {dispatchedAmbulance.vehicleNo}
                    </h3>
                    <p className="text-xs text-red-300 font-extrabold uppercase">
                      {dispatchedAmbulance.type}
                    </p>
                  </div>
                </div>

                {/* Driver Info Card */}
                <div className="bg-slate-900/90 border border-red-600/40 p-4 rounded-2xl grid sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Driver & Paramedic Lead</span>
                    <p className="font-bold text-sm text-white flex items-center gap-1.5 mt-0.5">
                      <User className="w-4 h-4 text-red-400" /> {dispatchedAmbulance.driverName}
                    </p>
                    <p className="text-xs text-emerald-400 font-semibold mt-1">
                      ⭐ {dispatchedAmbulance.rating} Rating ({dispatchedAmbulance.totalTrips} Emergency Trips)
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Driver Contact Phone</span>
                    <a
                      href={`tel:${dispatchedAmbulance.phone}`}
                      className="inline-flex items-center gap-2 mt-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow transition-all"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Call Driver: {dispatchedAmbulance.phone}</span>
                    </a>
                  </div>
                </div>

                {/* Dispatch Progress Steps */}
                <div className="flex items-center justify-between text-xs font-bold pt-2">
                  <span className={`flex items-center gap-1 ${dispatchStatus !== 'DISPATCHING' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    <CheckCircle2 className="w-4 h-4" /> 1. Dispatch Confirmed
                  </span>
                  <span className={`flex items-center gap-1 ${dispatchStatus === 'EN_ROUTE' || dispatchStatus === 'ARRIVED' ? 'text-emerald-400' : 'text-slate-500'}`}>
                    <Activity className="w-4 h-4" /> 2. GPS Navigation En Route
                  </span>
                  <span className={`flex items-center gap-1 ${dispatchStatus === 'ARRIVED' ? 'text-emerald-400' : 'text-slate-500'}`}>
                    <Navigation className="w-4 h-4" /> 3. Arrived at On-Site GPS
                  </span>
                </div>
              </div>

              {/* ETA Meter */}
              <div className="md:col-span-4 bg-slate-900 border-2 border-red-600/60 rounded-2xl p-6 text-center space-y-2 shadow-inner">
                <span className="text-xs font-bold text-red-300 uppercase tracking-wider block">ESTIMATED ARRIVAL TIME</span>
                <div className="font-impact text-5xl text-white tracking-tight">
                  {trackingEta} <span className="text-xl font-sans font-bold text-red-400">MINS</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Live GPS beacon active. Siren & emergency lights engaged.
                </p>
                <button
                  onClick={() => setDispatchedAmbulance(null)}
                  className="w-full mt-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl"
                >
                  Dismiss Live View
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Ambulance Radar Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            <div className="col-span-full py-12 text-center">
              <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
              <p className="text-xs font-bold text-slate-400">Scanning Nearest Ambulance Fleet...</p>
            </div>
          ) : (
            ambulances.map((amb) => (
              <div
                key={amb.id}
                className="bg-slate-800/90 border-2 border-slate-700 hover:border-red-600 rounded-3xl p-5 shadow-xl transition-all hover:scale-[1.02] group flex flex-col justify-between"
              >
                <div>
                  {/* Card Top */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 bg-red-600/30 border border-red-500/50 text-red-300 text-[10px] font-black uppercase rounded-lg">
                      {amb.typeCode}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-600/30">
                      ⚡ ETA {amb.etaMinutes} Mins
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-base text-white group-hover:text-red-400 transition-colors">
                    {amb.type}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Vehicle: {amb.vehicleNo} • {amb.distanceKm} km away
                  </p>

                  {/* Driver Details Box */}
                  <div className="my-4 p-3 bg-slate-900/90 rounded-2xl border border-slate-700/80">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-red-600/20 text-red-400 font-bold flex items-center justify-center text-xs shrink-0">
                        👨‍⚕️
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-bold text-white truncate">{amb.driverName}</p>
                        <p className="text-[10px] text-slate-400">Paramedic Specialist</p>
                      </div>
                    </div>

                    <a
                      href={`tel:${amb.phone}`}
                      className="mt-2 w-full py-2 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/40 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Call Driver: {amb.phone}</span>
                    </a>
                  </div>

                  {/* Equipment List */}
                  <div className="mb-4">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1.5">
                      Onboard ICU Equipment:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {amb.equipment.map((eq) => (
                        <span key={eq} className="px-2 py-0.5 bg-slate-900 text-slate-300 text-[10px] font-medium rounded">
                          ✓ {eq}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Dispatch Button */}
                <button
                  onClick={() => handleDispatch(amb)}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all"
                >
                  <Ambulance className="w-4 h-4" />
                  <span>Dispatch To My GPS</span>
                </button>

              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};
