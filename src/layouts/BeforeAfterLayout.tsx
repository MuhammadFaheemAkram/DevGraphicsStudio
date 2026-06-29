import { ArrowRightIcon } from '@heroicons/react/24/solid';
import type { BeforeAfterLayoutData } from '../types/post';

interface BeforeAfterLayoutProps {
  data: BeforeAfterLayoutData;
}

function TransformationCard({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: 'before' | 'after';
}) {
  return (
    <article className={`transform-card ${variant === 'after' ? 'transform-card-after' : ''}`}>
      <h2 className="transform-card-title">{title}</h2>
      <ul className="transform-list">
        {items.map((item) => (
          <li key={item} className="transform-list-item">
            <span className="transform-dot" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function BeforeAfterLayout({ data }: BeforeAfterLayoutProps) {
  return (
    <div className="before-after-layout">
      <TransformationCard title={data.beforeTitle} items={data.beforeItems} variant="before" />
      <div className="transform-transition">
        <ArrowRightIcon className="h-8 w-8" />
        {data.transitionLabel ? <span>{data.transitionLabel}</span> : null}
      </div>
      <TransformationCard title={data.afterTitle} items={data.afterItems} variant="after" />
    </div>
  );
}
