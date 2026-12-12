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
  address: 'Central Metro District (Default Fallback)',
  city: 'New Delhi (Default)',
  isGps: false,
  isIp: false,
  isManual: false,
  isDefault: true,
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
        return { ...DEFAULT_LOCATION, ...parsed, isDefault: false, loading: false };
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
    const ipProviders = [
      {
        url: 'https://ipwho.is/',
        parse: (d) => d.success !== false && d.latitude && d.longitude ? {
          lat: d.latitude,
          lng: d.longitude,
          city: d.city || 'Metro Area',
          address: [d.city, d.region, d.country].filter(Boolean).join(', ')
        } : null
      },
      {
        url: 'https://get.geojs.io/v1/ip/geo.json',
        parse: (d) => d.latitude && d.longitude ? {
          lat: parseFloat(d.latitude),
          lng: parseFloat(d.longitude),
          city: d.city || 'Metro Area',
          address: [d.city, d.region, d.country].filter(Boolean).join(', ')
        } : null
      },
      {
        url: 'https://ipapi.co/json/',
        parse: (d) => d.latitude && d.longitude ? {
          lat: d.latitude,
          lng: d.longitude,
          city: d.city || 'Metro Area',
          address: [d.city, d.region, d.country_name].filter(Boolean).join(', ')
        } : null
      },
      {
        url: 'http://ip-api.com/json/?fields=status,country,regionName,city,lat,lon',
        parse: (d) => d.status === 'success' && d.lat && d.lon ? {
          lat: d.lat,
          lng: d.lon,
          city: d.city || 'Metro Area',
          address: [d.city, d.regionName, d.country].filter(Boolean).join(', ')
        } : null
      }
    ];

    for (const provider of ipProviders) {
      try {
        const res = await fetch(provider.url);
        if (!res.ok) continue;
        const data = await res.json();
        const parsed = provider.parse(data);
        if (parsed && Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng)) {
          return {
            lat: parsed.lat,
            lng: parsed.lng,
            address: parsed.address || `${parsed.city} (IP Located)`,
            city: parsed.city,
            isGps: false,
            isIp: true,
            isManual: false,
            isDefault: false,
            error: 'GPS unavailable. Using approximate IP location.'
          };
        }
      } catch (err) {
        console.warn(`IP location provider failed (${provider.url}):`, err);
      }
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
            maximumAge: 60000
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
          isManual: false,
          isDefault: false,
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
      error: 'Geolocation unavailable. Please allow GPS or use "Set City" to set your area.'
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
      isManual: true,
      isDefault: false,
      loading: false,
      error: null,
      detectedAt: new Date().toISOString()
    };
    setLocation(newLoc);
    try {
      localStorage.setItem('wardrobe_user_location', JSON.stringify(newLoc));
    } catch (e) {}
  };

  // Auto-detect on initial load unless user manually pinned a location
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wardrobe_user_location');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.isManual) return;
      }
    } catch (e) {}
    detectLocation();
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
