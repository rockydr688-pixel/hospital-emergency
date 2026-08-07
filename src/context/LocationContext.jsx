import React, { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export const calculateDistanceKm = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 0;
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  return Math.round(d * 10) / 10;
};

const DEFAULT_LOCATION = {
  lat: 28.6139,
  lng: 77.2090,
  address: 'Central Metro District (Lat: 28.6139, Lng: 77.2090)',
  city: 'Central Metro',
  isGps: false,
  isIp: false,
  loading: false,
  error: null,
  detectedAt: null
};

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState(() => {
    try {
      const saved = localStorage.getItem('wardrobe_user_location');
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_LOCATION, ...parsed, loading: false };
      }
    } catch (e) {
      console.error('Error reading saved location:', e);
    }
    return DEFAULT_LOCATION;
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Reverse geocoding helper using Nominatim OpenStreetMap API
  const reverseGeocode = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14`,
        { headers: { 'User-Agent': 'WardrobeAI-EmergencyApp/1.0' } }
      );
      if (!res.ok) throw new Error('Geocoding response failed');
      const data = await res.json();
      
      const city = data.address?.city || data.address?.town || data.address?.suburb || data.address?.county || data.address?.state || 'Current Location';
      const road = data.address?.road || data.address?.neighbourhood || '';
      const formatted = road ? `${road}, ${city}` : (data.display_name ? data.display_name.split(',').slice(0, 3).join(',') : city);
      
      return {
        address: formatted || `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`,
        city: city
      };
    } catch (err) {
      console.warn('Reverse geocoding failed, using coordinates fallback:', err);
      return {
        address: `GPS Locked (Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)})`,
        city: 'GPS Location'
      };
    }
  };

  // IP-based Geolocation Fallback
  const fetchIpLocation = async () => {
    try {
      // Try ipapi.co first
      const res = await fetch('https://ipapi.co/json/');
      if (res.ok) {
        const data = await res.json();
        if (data.latitude && data.longitude) {
          const formatted = `${data.city || ''}, ${data.region || ''} ${data.country_name || ''}`.trim();
          return {
            lat: data.latitude,
            lng: data.longitude,
            address: formatted || `${data.city || 'Metro Area'} (IP Located)`,
            city: data.city || 'Metro Area',
            isGps: false,
            isIp: true,
            error: 'GPS disabled. Used IP location.'
          };
        }
      }
    } catch (err) {
      console.warn('ipapi.co failed, trying ip-api.com fallback:', err);
    }

    try {
      // Secondary fallback to ip-api.com
      const res2 = await fetch('http://ip-api.com/json/?fields=status,country,regionName,city,lat,lon');
      if (res2.ok) {
        const data2 = await res2.json();
        if (data2.status === 'success' && data2.lat && data2.lon) {
          return {
            lat: data2.lat,
            lng: data2.lon,
            address: `${data2.city}, ${data2.regionName} (IP Located)`,
            city: data2.city,
            isGps: false,
            isIp: true,
            error: 'GPS disabled. Used IP location.'
          };
        }
      }
    } catch (err2) {
      console.warn('IP location secondary fallback failed:', err2);
    }

    return null;
  };

  const detectLocation = async () => {
    setLocation(prev => ({ ...prev, loading: true, error: null }));

    // Try Browser Geolocation API first
    if ('geolocation' in navigator) {
      const getPositionPromise = () =>
        new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 8000,
            maximumAge: 0
          });
        });

      try {
        const pos = await getPositionPromise();
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        const geoResult = await reverseGeocode(lat, lng);

        const newLoc = {
          lat,
          lng,
          address: geoResult.address,
          city: geoResult.city,
          isGps: true,
          isIp: false,
          loading: false,
          error: null,
          detectedAt: new Date().toISOString()
        };

        setLocation(newLoc);
        try {
          localStorage.setItem('wardrobe_user_location', JSON.stringify(newLoc));
        } catch (e) {}
        return newLoc;
      } catch (geoErr) {
        console.warn('Browser GPS detection failed or permission denied:', geoErr.message);
      }
    }

    // Fallback: IP-based Geolocation
    const ipLoc = await fetchIpLocation();
    if (ipLoc) {
      const newLoc = {
        ...ipLoc,
        loading: false,
        detectedAt: new Date().toISOString()
      };
      setLocation(newLoc);
      try {
        localStorage.setItem('wardrobe_user_location', JSON.stringify(newLoc));
      } catch (e) {}
      return newLoc;
    }

    // Default fallback if all fail
    const fallbackLoc = {
      ...DEFAULT_LOCATION,
      loading: false,
      error: 'Geolocation unavailable. Default metro location set.'
    };
    setLocation(fallbackLoc);
    return fallbackLoc;
  };

  const setManualLocation = (lat, lng, address, city) => {
    const newLoc = {
      lat,
      lng,
      address,
      city: city || address,
      isGps: false,
      isIp: false,
      loading: false,
      error: null,
      detectedAt: new Date().toISOString()
    };
    setLocation(newLoc);
    try {
      localStorage.setItem('wardrobe_user_location', JSON.stringify(newLoc));
    } catch (e) {}
  };

  // Auto-detect on initial load if location hasn't been set yet
  useEffect(() => {
    if (!localStorage.getItem('wardrobe_user_location')) {
      detectLocation();
    }
  }, []);

  return (
    <LocationContext.Provider
      value={{
        location,
        detectLocation,
        setManualLocation,
        isSearchOpen,
        setIsSearchOpen
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
