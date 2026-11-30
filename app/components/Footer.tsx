'use client';

import { useApp } from './ThemeProvider';
import { t } from '../translations';
import Arrow from './Arrow';

const EMAIL = 'work@sebastianspeiser.com';

export default function Footer() {
  const { lang } = useApp();

  return (
    <>
      <section id="contact" className="contact">
        <div className="container contactGrid">
          <p className="sectionLabel">
            <span className="sectionIndex">{t.contact.index}</span>
            {t.contact.label[lang]}
          </p>
          <h2 className="contactHeading">{t.contact.heading[lang]}</h2>
          <div className="contactAside">
            <p className="contactSub">{t.contact.subtitle[lang]}</p>
            <a href={`mailto:${EMAIL}`} className="btn btnPrimary">
              {t.contact.btn[lang]}
              <Arrow />
            </a>
            <a href={`mailto:${EMAIL}`} className="contactEmail">{EMAIL}</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footerInner">
          <span>&copy; {new Date().getFullYear()} Sebastian Speiser</span>
          <span className="footerNote">{t.footer.copy[lang]}</span>
          <div className="footerLinks">
            <a href="https://github.com/5ebi" target="_blank" rel="noopener noreferrer" className="textLink">
              GitHub
            </a>
            <a href={`mailto:${EMAIL}`} className="textLink">Email</a>
          </div>
        </div>
      </footer>
    </>
  );
}
