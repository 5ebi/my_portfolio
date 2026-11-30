'use client';

import Image from 'next/image';
import { t } from '../translations';
import type { Lang } from '../translations';
import Arrow from './Arrow';

interface Project {
  readonly id: number;
  readonly title: Readonly<Record<Lang, string>>;
  readonly description: Readonly<Record<Lang, string>>;
  readonly tags: readonly string[];
  readonly liveUrl: string;
  readonly codeUrl: string;
  readonly previewImage?: string;
  readonly status: Readonly<Record<Lang, string>>;
}

export default function ProjectCard({
  project,
  lang,
  index,
}: {
  project: Project;
  lang: Lang;
  index: number;
}) {
  const href = project.liveUrl || project.codeUrl;
  const title = project.title[lang];

  let media;
  if (project.previewImage) {
    media = (
      <div className="projectScreen">
        <Image
          src={project.previewImage}
          alt={`${title} — website preview`}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="projectScreenImg"
        />
      </div>
    );
  } else if (project.liveUrl) {
    media = (
      <div className="projectScreen">
        <iframe
          src={project.liveUrl}
          className="projectIframe"
          title={`${title} — live preview`}
          loading="lazy"
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    );
  } else {
    media = (
      <div className="projectPlaceholder" aria-hidden="true">
        <span className="projectPlaceholderWord">{title}</span>
      </div>
    );
  }

  return (
    <article className={`project ${index % 2 === 1 ? 'projectFlip' : ''}`}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="projectMedia"
        aria-label={title}
        tabIndex={-1}
      >
        {media}
      </a>

      <div className="projectBody">
        <div className="projectMeta">
          <span className="status">
            <span
              className={`statusDot ${project.liveUrl ? '' : 'statusDotMuted'}`}
              aria-hidden="true"
            />
            {project.status[lang]}
          </span>
        </div>
        <h3 className="projectTitle">{title}</h3>
        <p className="projectDesc">{project.description[lang]}</p>
        <p className="projectTags">{project.tags.join(' · ')}</p>
        <div className="projectLinks">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary btnSmall">
              {t.projects.viewLive[lang]}
              <Arrow external />
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btnSecondary btnSmall">
              {t.projects.source[lang]}
              <Arrow external />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
