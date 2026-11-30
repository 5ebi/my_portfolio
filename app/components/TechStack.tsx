'use client';

import { useApp } from './ThemeProvider';
import { t } from '../translations';
import SectionHead from './SectionHead';

export default function TechStack() {
  const { lang } = useApp();

  return (
    <section id="stack" className="section">
      <div className="container">
        <SectionHead
          index={t.stack.index}
          label={t.stack.label[lang]}
          heading={t.stack.heading[lang]}
        />
        <dl className="specs">
          {t.capabilities.map((group) => (
            <div key={group.area.en} className="specRow">
              <dt className="specArea">{group.area[lang]}</dt>
              <dd className="specItems">
                {group.items.map((item) => (
                  <span key={item} className="specItem">{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
