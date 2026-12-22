import { createContext, useContext, useEffect, useState, type FC, type ReactNode } from 'react';

export type Language = 'en' | 'ur';

interface LanguageContextValue {
  language: Language;
  isRtl: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  isRtl: false,
  setLanguage: () => undefined,
  toggleLanguage: () => undefined,
});

export const LanguageProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('ats_resume_studio_lang');
      return saved === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });

  const isRtl = language === 'ur';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('ats_resume_studio_lang', language);
    } catch {
      // ignore storage errors
    }
  }, [language, isRtl]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        isRtl,
        setLanguage,
        toggleLanguage: () => setLanguage((prev) => (prev === 'en' ? 'ur' : 'en')),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
