import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
  PhotoIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import { Card } from '../components/Card';
import { TechBadges } from '../components/TechBadges';
import type { ProjectHeroLayoutData } from '../types/post';

interface ProjectHeroLayoutProps {
  data: ProjectHeroLayoutData;
}

export function ProjectHeroLayout({ data }: ProjectHeroLayoutProps) {
  const hasLinks = data.githubUrl || data.demoUrl;

  return (
    <div className="project-hero-layout">
      <div className="project-hero-main">
        <div className="project-hero-copy">
          <p className="project-hero-description">{data.description}</p>
          <span className="project-hero-label">Built with</span>
          <TechBadges items={data.techStack} />
          {hasLinks ? (
            <div className="project-hero-links">
              {data.githubUrl ? (
                <a href={data.githubUrl} className="project-hero-link" target="_blank" rel="noreferrer">
                  <CodeBracketIcon className="h-5 w-5" aria-hidden="true" />
                  GitHub
                </a>
              ) : null}
              {data.demoUrl ? (
                <a href={data.demoUrl} className="project-hero-link" target="_blank" rel="noreferrer">
                  <ArrowTopRightOnSquareIcon className="h-5 w-5" aria-hidden="true" />
                  Live Demo
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="project-hero-preview">
          {data.image ? (
            <img src={data.image} alt="Project preview" className="project-hero-image" />
          ) : (
            <div className="project-hero-placeholder">
              <PhotoIcon className="h-12 w-12" aria-hidden="true" />
              <span>Project Preview</span>
            </div>
          )}
          {data.stats ? (
            <div className="project-stats">
              {data.stats.stars !== undefined ? (
                <span><StarIcon className="h-4 w-4" aria-hidden="true" /> {data.stats.stars} stars</span>
              ) : null}
              {data.stats.commits !== undefined ? <span>{data.stats.commits} commits</span> : null}
              {data.stats.version ? <span>v{data.stats.version}</span> : null}
            </div>
          ) : null}
        </div>
      </div>
      <Card title="Key Features" body={data.features} className="project-hero-features" />
    </div>
  );
}
