import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Bilingual, Lang } from '@/data/content';

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (b: Bilingual | string | undefined) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  setLang: () => undefined,
  t: (b) => (typeof b === 'string' ? b : b?.en ?? ''),
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  const t = (b: Bilingual | string | undefined) => {
    if (!b) return '';
    if (typeof b === 'string') return b;
    return b[lang] || b.en;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
