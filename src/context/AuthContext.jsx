import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pulse_rescue_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [driverUser, setDriverUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pulse_rescue_driver');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login'); // 'login' | 'signup' | 'google' | 'phone'
  const [driverPortalOpen, setDriverPortalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('pulse_rescue_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('pulse_rescue_user');
    }
  }, [user]);

  useEffect(() => {
    if (driverUser) {
      localStorage.setItem('pulse_rescue_driver', JSON.stringify(driverUser));
    } else {
      localStorage.removeItem('pulse_rescue_driver');
    }
  }, [driverUser]);

  const loginWithEmail = async (email, password) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        setAuthModalOpen(false);
        return { success: true };
      }
    } catch (err) {
      // Fallback local mock if backend offline
      const mockUser = {
        id: 'usr-' + Date.now(),
        name: email ? email.split('@')[0] : 'Emergency Resident',
        email: email || 'resident@lifeline.org',
        authProvider: 'email',
        phone: '+1 (555) 890-1234',
        bloodGroup: 'O+ Positive',
        emergencyContacts: [
          { name: 'Dr. Sarah Jenkins (Family Physician)', phone: '+1 (555) 998-1122' }
        ]
      };
      setUser(mockUser);
      setAuthModalOpen(false);
      return { success: true };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/google', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        setAuthModalOpen(false);
        return { success: true };
      }
    } catch (err) {
      const mockGoogle = {
        id: 'usr-google-' + Date.now(),
        name: 'Alex Johnson',
        email: 'alex.johnson@gmail.com',
        authProvider: 'google',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        phone: '+1 (555) 345-6789',
        bloodGroup: 'A+ Positive',
        emergencyContacts: [
          { name: 'Spouse (Alex Johnson)', phone: '+1 (555) 443-1200' }
        ]
      };
      setUser(mockGoogle);
      setAuthModalOpen(false);
      return { success: true };
    }
  };

  const loginWithPhone = async (phone, otp) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/phone-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp })
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        setAuthModalOpen(false);
        return { success: true };
      }
    } catch (err) {
      const mockPhone = {
        id: 'usr-phone-' + Date.now(),
        name: 'Verified Mobile User',
        phone: phone || '+1 (555) 777-8899',
        authProvider: 'phone',
        bloodGroup: 'B+ Positive',
        emergencyContacts: []
      };
      setUser(mockPhone);
      setAuthModalOpen(false);
      return { success: true };
    }
  };

  // Ambulance Driver Registration, Login & Partner Methods
  const loginDriver = async (credentials) => {
    try {
      const res = await fetch('http://localhost:5000/api/driver/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await res.json();
      if (data.success) {
        setDriverUser(data.driver);
        return { success: true, driver: data.driver };
      } else {
        return { success: false, message: data.message || 'Driver login failed' };
      }
    } catch (err) {
      // Local fallback driver lookup if backend offline
      const mockDriver = {
        id: 'amb-' + Math.floor(100 + Math.random() * 900),
        driverName: 'Captain Driver ' + (credentials.vehicleNo || 'EMRG-8892'),
        phone: credentials.phone || credentials.identifier || '+1 (555) 019-2831',
        vehicleNo: (credentials.vehicleNo || 'EMRG-8892').toUpperCase(),
        type: 'ALS (Advanced Life Support)',
        typeCode: 'ALS',
        equipment: ['Oxygen Cylinder', 'Defibrillator', 'Stretcher'],
        lat: 28.6139,
        lng: 77.2090,
        status: 'AVAILABLE',
        isOnline: true,
        rating: 5.0,
        totalTrips: 1,
        registeredAt: new Date().toISOString()
      };
      setDriverUser(mockDriver);
      return { success: true, driver: mockDriver };
    }
  };

  const registerDriver = async (driverData) => {
    try {
      const res = await fetch('http://localhost:5000/api/driver/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(driverData)
      });
      const data = await res.json();
      if (data.success) {
        setDriverUser(data.driver);
        return { success: true, driver: data.driver };
      } else {
        return { success: false, message: data.message || 'Registration failed' };
      }
    } catch (err) {
      // Local fallback driver creation
      const newDriver = {
        id: 'amb-' + Math.floor(100 + Math.random() * 900),
        driverName: driverData.driverName || 'Emergency Driver Partner',
        phone: driverData.phone || '+1 (555) 992-0011',
        vehicleNo: (driverData.vehicleNo || 'EMRG-9999').toUpperCase(),
        type: driverData.type || 'ALS (Advanced Life Support)',
        typeCode: (driverData.type || 'ALS').split(' ')[0],
        equipment: driverData.equipment || ['Oxygen Cylinder', 'Defibrillator', 'Stretcher'],
        lat: driverData.lat || 28.6139,
        lng: driverData.lng || 77.2090,
        status: 'AVAILABLE',
        isOnline: true,
        rating: 5.0,
        totalTrips: 0,
        registeredAt: new Date().toISOString()
      };
      setDriverUser(newDriver);
      return { success: true, driver: newDriver };
    }
  };

  const toggleDriverOnline = (isOnline) => {
    if (driverUser) {
      const updated = {
        ...driverUser,
        isOnline,
        status: isOnline ? 'AVAILABLE' : 'OFFLINE'
      };
      setDriverUser(updated);
      try {
        fetch('http://localhost:5000/api/driver/toggle-online', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ driverId: driverUser.id, isOnline })
        });
      } catch (e) {}
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pulse_rescue_user');
  };

  const logoutDriver = () => {
    setDriverUser(null);
    localStorage.removeItem('pulse_rescue_driver');
  };

  const openAuthModal = (tab = 'login') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  const openDriverPortal = () => {
    setDriverPortalOpen(true);
  };

  const closeDriverPortal = () => {
    setDriverPortalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        driverUser,
        isAuthenticated: !!user,
        isDriverAuthenticated: !!driverUser,
        loginWithEmail,
        loginWithGoogle,
        loginWithPhone,
        registerDriver,
        loginDriver,
        toggleDriverOnline,
        logout,
        logoutDriver,
        authModalOpen,
        authModalTab,
        setAuthModalTab,
        openAuthModal,
        closeAuthModal,
        driverPortalOpen,
        openDriverPortal,
        closeDriverPortal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
