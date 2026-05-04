import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const raw = localStorage.getItem('theme');
    if (raw === 'dark' || raw === 'light') return raw;

    if (raw != null) {
      try {
        const parsed = JSON.parse(raw);
        if (typeof parsed === 'boolean') return parsed ? 'dark' : 'light';
      } catch {
        localStorage.removeItem('theme');
      }
    }

    const prefersDark =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;

    return prefersDark ? 'dark' : 'light';
  });

  const [vision, setVision] = useState(() => {
    const raw = localStorage.getItem('vision');
    if (raw === 'color' || raw === 'normal') return raw;
    if (raw === 'assist') return 'normal';

    if (raw != null) {
      try {
        const parsed = JSON.parse(raw);
        if (typeof parsed === 'boolean') return parsed ? 'color' : 'normal';
      } catch {
        localStorage.removeItem('vision');
      }
    }

    return 'normal';
  });

  const [fontScale, setFontScale] = useState(() => {
    const raw = localStorage.getItem('fontScale');
    if (raw == null) return 1;
    const n = Number(raw);
    if (!Number.isFinite(n)) return 1;
    return n;
  });

  const fontMin = 0.85;
  const fontMax = 1.35;
  const fontStep = 0.1;

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleVision = () => {
    setVision((prev) => (prev === 'color' ? 'normal' : 'color'));
  };

  useEffect(() => {
    localStorage.setItem('theme', theme);
    localStorage.setItem('vision', vision);
    localStorage.setItem('fontScale', String(fontScale));

    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.vision = vision;
    root.style.colorScheme = theme;
    root.style.setProperty('--font-scale', String(fontScale));
  }, [theme, vision, fontScale]);

  const increaseFont = () => {
    setFontScale((prev) => Math.min(fontMax, Math.round((prev + fontStep) * 100) / 100));
  };

  const decreaseFont = () => {
    setFontScale((prev) => Math.max(fontMin, Math.round((prev - fontStep) * 100) / 100));
  };

  const resetFont = () => {
    setFontScale(1);
  };

  const value = {
    theme,
    isDarkMode: theme === 'dark',
    toggleTheme,
    vision,
    isVisionColor: vision === 'color',
    toggleVision,
    fontScale,
    fontMin,
    fontMax,
    increaseFont,
    decreaseFont,
    resetFont
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}; 
