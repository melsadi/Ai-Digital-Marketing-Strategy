import React, { createContext, useState, useContext, useCallback, ReactNode } from 'react';
import { strings } from '../constants';
import { Language } from '../types';

interface LocalizationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export const LocalizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.className = lang === 'ar' ? 'font-cairo' : 'font-sans';
  };

  const t = useCallback((key: string): string => {
    return strings[key]?.[language] || key;
  }, [language]);

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  // FIX: Replaced JSX with React.createElement to be valid in a .ts file.
  return React.createElement(LocalizationContext.Provider, { value: { language, setLanguage: handleSetLanguage, t, dir } }, children);
};

export const useLocalization = (): LocalizationContextType => {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};
