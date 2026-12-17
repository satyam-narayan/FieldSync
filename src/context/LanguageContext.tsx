import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import i18n, { Language } from '@/i18n';
import { preferences } from '@/storage/preferences';

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const initialLanguage = (): Language =>
  preferences.getString('language') === 'hi' ? 'hi' : 'en';

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, update] = useState(initialLanguage);
  const setLanguage = useCallback((next: Language) => {
    preferences.set('language', next);
    i18n.changeLanguage(next);
    update(next);
  }, []);
  const value = useMemo(
    () => ({ language, setLanguage }),
    [language, setLanguage],
  );
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useAppLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('LanguageProvider is missing');
  return context;
};
