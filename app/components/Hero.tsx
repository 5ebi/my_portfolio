'use client';

import Image from 'next/image';
import { useApp } from './ThemeProvider';
import { t } from '../translations';
import Arrow from './Arrow';

export default function Hero() {
  const { lang } = useApp();

  return (
    <section className="hero" id="top">
      <div className="container heroGrid">
        <div className="heroText">
          <p className="eyebrow">{t.hero.eyebrow[lang]}</p>
          <h1 className="heroName">
            Sebastian <span className="heroNameLast">Speiser</span>
          </h1>
        </div>

        <figure className="heroPortrait">
          <div className="heroPortraitFrame">
            <div className="heroPortraitInner">
              <Image
                src="/images/profile.webp"
                alt="Portrait of Sebastian Speiser"
                fill
                priority
                sizes="(min-width: 1024px) 34vw, (min-width: 768px) 42vw, 100vw"
                className="heroPortraitImg"
              />
            </div>
          </div>
          <figcaption className="heroCaption">
            <span>{t.hero.caption[lang]}</span>
            <span className="status">
              <span className="statusDot" aria-hidden="true" />
              {t.hero.status[lang]}
            </span>
          </figcaption>
        </figure>

        <div className="heroIntro">
          <p className="heroDesc">{t.hero.subtitle[lang]}</p>
          <div className="heroCtas">
            <a href="#contact" className="btn btnPrimary">
              {t.hero.cta[lang]}
              <Arrow />
            </a>
            <a href="#projects" className="btn btnSecondary">
              {t.hero.work[lang]}
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
