import { Badge } from './Badge';

interface TechBadgesProps {
  items: string[];
  variant?: 'green' | 'outline';
}

export function TechBadges({ items, variant = 'outline' }: TechBadgesProps) {
  return (
    <div className="tech-badges">
      {items.map((item) => (
        <Badge key={item} variant={variant}>{item}</Badge>
      ))}
    </div>
  );
}
