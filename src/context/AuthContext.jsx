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

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login'); // 'login' | 'signup' | 'google' | 'phone'

  useEffect(() => {
    if (user) {
      localStorage.setItem('pulse_rescue_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('pulse_rescue_user');
    }
  }, [user]);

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

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pulse_rescue_user');
  };

  const openAuthModal = (tab = 'login') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loginWithEmail,
        loginWithGoogle,
        loginWithPhone,
        logout,
        authModalOpen,
        authModalTab,
        setAuthModalTab,
        openAuthModal,
        closeAuthModal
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
