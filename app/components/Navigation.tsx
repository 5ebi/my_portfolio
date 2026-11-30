'use client';

import { useApp } from './ThemeProvider';
import { t } from '../translations';

export default function Navigation() {
  const { theme, lang, toggleTheme, toggleLang } = useApp();

  return (
    <header className="nav">
      <div className="navInner">
        <a href="#top" className="navLogo">
          Sebastian Speiser
        </a>

        <nav className="navLinks" aria-label="Main">
          <a href="#projects" className="navLink">{t.nav.projects[lang]}</a>
          <a href="#stack" className="navLink">{t.nav.stack[lang]}</a>
        </nav>

        <div className="navActions">
          <button
            type="button"
            onClick={toggleLang}
            className="navIconBtn navLang"
            aria-label={t.nav.lang[lang]}
          >
            {lang === 'en' ? 'DE' : 'EN'}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="navIconBtn"
            aria-label={theme === 'dark' ? t.nav.themeLight[lang] : t.nav.themeDark[lang]}
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" />
                <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7z" />
              </svg>
            )}
          </button>
          <a href="#contact" className="navCta">{t.nav.contact[lang]}</a>
        </div>
      </div>
    </header>
  );
}
