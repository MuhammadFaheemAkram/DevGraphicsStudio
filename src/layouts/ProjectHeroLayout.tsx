
import { Card } from '../components/Card';
import { TechBadges } from '../components/TechBadges';
import type { ProjectHeroLayoutData } from '../types/post';

interface ProjectHeroLayoutProps {
  data: ProjectHeroLayoutData;
}

export function ProjectHeroLayout({ data }: ProjectHeroLayoutProps) {
  

  return (
    <div className="project-hero-layout">
      <div className="project-hero-copy">
          <p className="project-hero-description">{data.description}</p>
          <span className="project-hero-label">Built with</span>
          <TechBadges items={data.techStack} />
        </div>
      <Card title="Key Features" body={data.features} className="project-hero-features" />
    </div>
  );
}
