import type { PyramidLayoutData, PyramidLevel } from '../types/post';

interface PyramidLayoutProps {
  data: PyramidLayoutData;
}

const pyramidWidthClasses = ['w-[52%]', 'w-[66%]', 'w-[80%]', 'w-[92%]', 'w-full'];

function getPyramidWidthClass(index: number, total: number) {
  if (total <= 1) {
    return 'w-full';
  }

  const scaledIndex = Math.round((index / (total - 1)) * (pyramidWidthClasses.length - 1));
  return pyramidWidthClasses[scaledIndex] ?? 'w-full';
}

function PyramidRow({
  level,
  index,
  total,
}: {
  level: PyramidLevel;
  index: number;
  total: number;
}) {
  const isTopLevel = index === 0;

  return (
    <article
      className={`pyramid-level ${getPyramidWidthClass(index, total)} ${
        isTopLevel ? 'pyramid-level-top' : ''
      }`}
    >
      <h2 className="pyramid-title">{level.title}</h2>
      {level.description ? <p className="pyramid-description">{level.description}</p> : null}
    </article>
  );
}

export function PyramidLayout({ data }: PyramidLayoutProps) {
  const visualLevels = [...data.levels].reverse();

  return (
    <div className="pyramid-layout">
      {visualLevels.map((level, index) => (
        <PyramidRow
          key={`${level.title}-${index}`}
          level={level}
          index={index}
          total={visualLevels.length}
        />
      ))}
    </div>
  );
}
