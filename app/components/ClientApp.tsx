'use client';

import ThemeProvider, { useApp } from './ThemeProvider';
import Navigation from './Navigation';
import Hero from './Hero';
import ProjectCard from './ProjectCard';
import TechStack from './TechStack';
import Footer from './Footer';
import ScrollReveal from './ScrollReveal';
import SectionHead from './SectionHead';
import { t } from '../translations';

function Projects() {
  const { lang } = useApp();

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          index={t.projects.index}
          label={t.projects.label[lang]}
          heading={t.projects.heading[lang]}
        />
        <div className="projectList">
          {t.projectData.map((project, i) => (
            <ScrollReveal key={project.id}>
              <ProjectCard project={project} lang={lang} index={i} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Main() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <ScrollReveal>
          <TechStack />
        </ScrollReveal>
        <Footer />
      </main>
    </>
  );
}

export default function ClientApp() {
  return (
    <ThemeProvider>
      <Main />
    </ThemeProvider>
  );
}
