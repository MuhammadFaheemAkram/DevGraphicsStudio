import { Badge } from './Badge';
import type { TemplateV2PostMetadata } from '../types/post';

interface HeaderProps {
  template?: 'v1' | 'v2';
  project?: Pick<TemplateV2PostMetadata, 'projectName' | 'projectNumber'>;
}

export function Header({ template = 'v1', project }: HeaderProps) {
  const showProjectBadge =
    template === 'v2' && project?.projectName && typeof project.projectNumber === 'number';
    const isV2 = template === 'v2';

  return (
    <header className={`post-header ${isV2 ? 'post-header-v2' : ''}`} aria-label="Post series metadata">
      <div className="post-header">
          <Badge>{isV2 ? 'Engineering Portfolio' : 'Learning Journey'}</Badge>
          <Badge variant="outline">8 Years In Mobile Development</Badge>
        </div>
      {showProjectBadge ? (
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
