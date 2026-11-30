'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Lang } from '../translations';

type Theme = 'dark' | 'light';

const Ctx = createContext<{
  theme: Theme;
  lang: Lang;
  toggleTheme: () => void;
  toggleLang: () => void;
}>({ theme: 'light', lang: 'en', toggleTheme: () => {}, toggleLang: () => {} });

export const useApp = () => useContext(Ctx);

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme | null>(null);
  const [lang, setLang] = useState<Lang>('en');

  // Until the visitor picks a theme, follow the system setting (handled in CSS).
  useEffect(() => {
    if (theme) document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setSystemDark(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const current: Theme = theme ?? (systemDark ? 'dark' : 'light');

  return (
    <Ctx.Provider value={{
      theme: current,
      lang,
      toggleTheme: () => setTheme(current === 'dark' ? 'light' : 'dark'),
      toggleLang: () => setLang(l => (l === 'en' ? 'de' : 'en')),
    }}>
      {children}
    </Ctx.Provider>
  );
}
