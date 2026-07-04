import { Badge } from './Badge';

export function Header() {
  return (
    <header className="post-header" aria-label="Post series metadata">
      <Badge>Learning Journey</Badge>
      <Badge variant="outline">8 Years In Mobile Development</Badge>
    </header>
  );
}
