export type Lang = 'en' | 'de';

export const t = {
  nav: {
    projects: { en: 'Work', de: 'Projekte' },
    stack: { en: 'Capabilities', de: 'Können' },
    contact: { en: 'Contact', de: 'Kontakt' },
    themeDark: { en: 'Switch to dark theme', de: 'Zum dunklen Design wechseln' },
    themeLight: { en: 'Switch to light theme', de: 'Zum hellen Design wechseln' },
    lang: { en: 'Deutsch', de: 'English' },
  },
  hero: {
    eyebrow: { en: 'Frontend Developer — Vienna', de: 'Frontend Developer — Wien' },
    subtitle: {
      en: 'I design and build digital products that feel right. Clean interfaces, sharp code, no fluff. From concept to deploy — experiences that work as good as they look.',
      de: 'Ich designe und baue digitale Produkte, die sich richtig anfühlen. Klare Interfaces, sauberer Code, kein Überfluss. Vom Konzept bis zum Deploy — Erlebnisse, die so gut funktionieren, wie sie aussehen.',
    },
    cta: { en: 'Start a project', de: 'Projekt starten' },
    work: { en: 'See the work', de: 'Arbeiten ansehen' },
    caption: { en: 'Sebastian Speiser, Vienna', de: 'Sebastian Speiser, Wien' },
    status: { en: 'Open for projects', de: 'Offen für Projekte' },
  },
  projects: {
    index: '01',
    label: { en: 'Selected work', de: 'Ausgewählte Arbeiten' },
    heading: {
      en: 'Products built to be used, not just looked at.',
      de: 'Produkte, die man benutzt — nicht nur ansieht.',
    },
    viewLive: { en: 'Visit site', de: 'Website ansehen' },
    source: { en: 'View source', de: 'Quellcode ansehen' },
  },
  stack: {
    index: '02',
    label: { en: 'Capabilities', de: 'Können' },
    heading: {
      en: 'A focused toolkit, used every day.',
      de: 'Ein fokussiertes Werkzeug, jeden Tag im Einsatz.',
    },
  },
  contact: {
    index: '03',
    label: { en: "What's next", de: 'Was kommt als Nächstes' },
    heading: {
      en: "Got an idea? Let's make it real.",
      de: 'Eine Idee? Lass sie uns umsetzen.',
    },
    subtitle: {
      en: "I'm always interested in new projects, collaborations and ambitious ideas.",
      de: 'Ich bin immer offen für neue Projekte, Kollaborationen und ambitionierte Ideen.',
    },
    btn: { en: 'Say hello', de: 'Sag hallo' },
  },
  footer: {
    copy: { en: 'Designed and built in Vienna', de: 'Gestaltet und gebaut in Wien' },
  },
  projectData: [
    {
      id: 1,
      title: { en: 'Psychotherapy Practice', de: 'Psychotherapie Praxis' },
      description: {
        en: 'A calming, trust-building web presence for a psychotherapy practice. Fast, accessible, and optimized to rank locally.',
        de: 'Eine beruhigende, vertrauensbildende Webpräsenz für eine Psychotherapie-Praxis. Schnell, barrierefrei und lokal optimiert.',
      },
      tags: ['Next.js', 'TypeScript', 'React', 'SEO'],
      liveUrl: 'https://psychotherapie-rusch.at',
      codeUrl: '',
      status: { en: 'Live', de: 'Live' },
    },
    {
      id: 2,
      title: { en: 'Paw Match', de: 'Paw Match' },
      description: {
        en: 'A mobile app connecting dog owners with compatible matches nearby. Swipe, match, meet.',
        de: 'Eine Mobile App, die Hundebesitzer mit passenden Matches in der Nähe verbindet. Swipen, matchen, treffen.',
      },
      tags: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'PostgreSQL'],
      liveUrl: '',
      codeUrl: 'https://github.com/5ebi/finalproject-fall-2024-atvie',
      status: { en: 'In progress', de: 'In Entwicklung' },
    },
    {
      id: 3,
      title: { en: 'whyem', de: 'whyem' },
      description: {
        en: 'AI-powered content platform. Custom templates, smart SEO tools, and a workflow that actually makes sense.',
        de: 'KI-gestützte Content-Plattform. Individuelle Vorlagen, smarte SEO-Tools und ein Workflow, der wirklich Sinn macht.',
      },
      tags: ['Next.js', 'OpenAI', 'TailwindCSS'],
      liveUrl: 'https://whyem.com',
      codeUrl: '',
      previewImage: '/images/whyem_screenshot.webp',
      status: { en: 'Live', de: 'Live' },
    },
  ],
  capabilities: [
    {
      area: { en: 'Frontend', de: 'Frontend' },
      items: ['React', 'Next.js', 'TypeScript', 'HTML & CSS'],
    },
    {
      area: { en: 'Mobile', de: 'Mobile' },
      items: ['React Native', 'Expo'],
    },
    {
      area: { en: 'Backend & data', de: 'Backend & Daten' },
      items: ['Node.js', 'PostgreSQL'],
    },
    {
      area: { en: 'Craft', de: 'Handwerk' },
      items: ['Responsive UI', 'Accessibility', 'Technical SEO', 'Performance'],
    },
  ],
} as const;
