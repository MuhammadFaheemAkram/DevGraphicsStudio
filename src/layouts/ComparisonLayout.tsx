import { Card } from '../components/Card';
import type { ComparisonLayoutData } from '../types/post';

interface ComparisonLayoutProps {
  data: ComparisonLayoutData;
}

export function ComparisonLayout({ data }: ComparisonLayoutProps) {
  return (
    <div className="grid w-full grid-cols-[1fr_auto_1fr] items-stretch gap-6">
      <Card title={data.left.title} body={data.left.body} />
      <div className="flex items-center">
        <div className="rounded-full border border-post-accent px-5 py-4 font-mono text-badge text-post-accent">
          {data.centerLabel ?? 'VS'}
        </div>
      </div>
      <Card title={data.right.title} body={data.right.body} accent={data.favorRight} />
    </div>
  );
}
