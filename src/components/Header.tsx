import { Badge } from './Badge';
import { BRAND } from '../brand';
import type { PostTemplate } from '../types/post';

interface HeaderProps {
  template?: PostTemplate;
  project?: { projectName: string; projectNumber: number };
}

export function Header({ template = 'v1', project }: HeaderProps) {
  const isV2 = template === 'v2';
  const showProjectBadge = isV2 && Boolean(project);

  return (
    <header className={`post-header ${isV2 ? 'post-header-v2' : ''}`} aria-label="Post series metadata">
      <div className="post-header">
        <Badge>{isV2 ? BRAND.headerBadgeV2 : BRAND.headerBadgeV1}</Badge>
        <Badge variant="outline">{BRAND.headerBadgeSecondary}</Badge>
      </div>
      {showProjectBadge && project ? (
        <div
          className="project-badge"
          aria-label={`Project ${String(project.projectNumber).padStart(2, '0')}: ${project.projectName}`}
        >
          <span>Project {String(project.projectNumber).padStart(2, '0')}</span>
          <strong>{project.projectName}</strong>
        </div>
      ) : null}
    </header>
  );
}
