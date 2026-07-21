import { Card } from '../components/Card';
import { TechBadges } from '../components/TechBadges';
import { FolderTree } from './FolderTreeLayout';
import { ArchitectureLayout } from './ArchitectureLayout';
import type { ProjectOverviewLayoutData } from '../types/post';

interface ProjectOverviewLayoutProps {
  data: ProjectOverviewLayoutData;
}

export function ProjectOverviewLayout({ data }: ProjectOverviewLayoutProps) {
  return (
    <div className="project-overview-layout">
      <div className="project-overview-grid">
        <Card title="Project Structure" className="project-overview-card">
          <FolderTree nodes={data.folderTree} compact />
        </Card>
        <Card title="Architecture" className="project-overview-card project-overview-architecture">
          <ArchitectureLayout data={{ nodes: data.architectureNodes }} />
        </Card>
        <Card title="Tech Stack" className="project-overview-card">
          <span className="project-overview-label">Core tools</span>
          <TechBadges items={data.techSummary} />
        </Card>
      </div>
      <Card title="Engineering Notes" body={data.notes} className="project-overview-notes" />
    </div>
  );
}
