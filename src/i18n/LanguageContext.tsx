import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { translations } from './translations';

type Lang = 'en' | 'es';

interface LangContextValue {
  lang: Lang;
  t: (text: string) => string;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es');

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'es' : 'en'));
  }, []);

  const t = useCallback(
    (text: string): string => {
      if (lang === 'en') return text;
      return translations[text] ?? text;
    },
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLanguage(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
