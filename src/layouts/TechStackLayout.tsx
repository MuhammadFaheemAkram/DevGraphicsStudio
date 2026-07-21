import { Card } from '../components/Card';
import { TechBadges } from '../components/TechBadges';
import type { TechStackLayoutData } from '../types/post';

interface TechStackLayoutProps {
  data: TechStackLayoutData;
}

export function TechStackLayout({ data }: TechStackLayoutProps) {
  return (
    <div className="tech-stack-layout">
      {data.categories.map((category) => (
        <Card key={category.title} title={category.title} className="tech-stack-card">
          <TechBadges items={category.technologies} />
        </Card>
      ))}
    </div>
  );
}
