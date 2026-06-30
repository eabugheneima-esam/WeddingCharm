import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Language, Translations, translations } from '@/constants/translations';

const LANG_STORAGE_KEY = '@wedding_app_language';

interface LanguageContextType {
  language: Language;
  t: Translations;
  isRTL: boolean;
  setLanguage: (lang: Language) => Promise<void>;
  toggleLanguage: () => Promise<void>;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function detectSystemLanguage(): Language {
  try {
    // Try to detect from I18nManager (React Native provides locale info)
    const isRTL = I18nManager.isRTL;
    if (isRTL) return 'ar';
  } catch {}
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const saved = await AsyncStorage.getItem(LANG_STORAGE_KEY);
        if (saved === 'ar' || saved === 'en') {
          setLanguageState(saved as Language);
        } else {
          const detected = detectSystemLanguage();
          setLanguageState(detected);
        }
      } catch {
        setLanguageState('en');
      } finally {
        setIsReady(true);
      }
    };
    loadLanguage();
  }, []);

  const setLanguage = useCallback(async (lang: Language) => {
    setLanguageState(lang);
    try {
      await AsyncStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }, []);

  const toggleLanguage = useCallback(async () => {
    const next: Language = language === 'en' ? 'ar' : 'en';
    await setLanguage(next);
  }, [language, setLanguage]);

  const isRTL = language === 'ar';
  const t = translations[language];

  if (!isReady) return null;

  return (
    <LanguageContext.Provider value={{ language, t, isRTL, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
