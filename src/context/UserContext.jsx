import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('vc_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('vc_settings');
    return saved ? JSON.parse(saved) : {
      textSize: 'medium', // small, medium, large
      theme: 'dark',
      highContrast: false,
      voiceSpeed: 1,
      voicePitch: 1,
    };
  });

  useEffect(() => {
    if (user) localStorage.setItem('vc_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('vc_settings', JSON.stringify(settings));
    // Apply text size globally
    document.documentElement.setAttribute('data-text-size', settings.textSize);
  }, [settings]);

  const login = (userData) => setUser(userData);
  const logout = () => {
    setUser(null);
    localStorage.removeItem('vc_user');
  };
  
  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <UserContext.Provider value={{ user, login, logout, settings, updateSettings }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
