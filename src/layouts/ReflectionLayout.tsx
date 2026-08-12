import type { ReflectionLayoutData } from '../types/post';

interface ReflectionLayoutProps {
  data: ReflectionLayoutData;
}

export function ReflectionLayout({ data }: ReflectionLayoutProps) {
  return (
    <div className="w-full space-y-8 text-center">
      <div className="center-statement whitespace-pre-line px-10 py-10 text-quote">{data.statement}</div>
      <div className="flex flex-wrap justify-center gap-5">
        {data.points.map((point) => (
          <div key={point} className="card-surface w-[292px] text-body text-post-white">
            {point}
          </div>
        ))}
      </div>
    </div>
  );
}
