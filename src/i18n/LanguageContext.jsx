import React, { createContext, useContext, useState, useLayoutEffect } from 'react';
import { translations } from './translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('language') || 'ar'; // Default to Arabic
    // Synchronously set DOM attributes on initial load before any component renders
    document.documentElement.lang = savedLanguage;
    document.documentElement.dir = savedLanguage === 'ar' ? 'rtl' : 'ltr';
    return savedLanguage;
  });

  // useLayoutEffect ensures DOM updates before the browser paints and before Swipers measure layout
  useLayoutEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const changeLanguage = (lang) => {
    if (lang === 'ar' || lang === 'en') {
      setLanguage(lang);
    }
  };

  /**
   * t(key) uses the key directly.
   * If the key doesn't exist in translations, it will return the key itself so it is visibly missing.
   * We also allow passing English text directly if we want a fallback behavior, but keys are preferred.
   */
  const t = (key) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  /**
   * Translates an exact text string to Arabic or vice versa if doing dynamic fallback
   * This is optional to help translate dynamically if needed without strict keys.
   */
  const translateText = (text, fallback) => {
    if (!text) return '';
    // Optional fallback structure for hardcoded big blobs from older code
    return fallback && language === 'en' ? fallback : text;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, changeLanguage, toggleLanguage, t, translateText }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
