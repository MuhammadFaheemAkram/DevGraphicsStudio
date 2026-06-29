import type { ReflectionLayoutData } from '../types/post';

interface ReflectionLayoutProps {
  data: ReflectionLayoutData;
}

export function ReflectionLayout({ data }: ReflectionLayoutProps) {
  return (
    <div className="w-full space-y-8 text-center">
      <div className="center-statement px-10 py-10 text-quote">{data.statement}</div>
      <div className="grid grid-cols-3 gap-5">
        {data.points.map((point) => (
          <div key={point} className="card-surface text-body text-post-white">
            {point}
          </div>
        ))}
      </div>
    </div>
  );
}
