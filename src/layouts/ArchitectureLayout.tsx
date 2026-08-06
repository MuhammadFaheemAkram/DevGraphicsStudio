import { ChevronDownIcon } from '@heroicons/react/24/solid';
import type { ArchitectureColumn, ArchitectureLayoutData } from '../types/post';

interface ArchitectureLayoutProps {
  data: ArchitectureLayoutData;
}

function FlowColumn({
  column,
  showConnectors,
}: {
  column: ArchitectureColumn;
  showConnectors: boolean;
}) {
  return (
    <article className="architecture-card">
      <h2 className="architecture-card-title">{column.title}</h2>
      <div className="space-y-2">
        {column.items.map((item, index) => (
          <div key={`${item}-${index}`}>
            <div className="architecture-row">{item}</div>
            {showConnectors && index < column.items.length - 1 ? (
              <div className="architecture-arrow">
                <ChevronDownIcon className="h-5 w-5" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </article>
  );
}

function SimpleArchitecture({ nodes }: { nodes: string[] }) {
  return (
    <div className="w-full max-w-[620px]">
      {nodes.map((node, index) => (
        <div key={`${node}-${index}`}>
          <div className="flow-node">{node}</div>
          {index < nodes.length - 1 ? (
            <div className="flow-arrow">
              <ChevronDownIcon className="h-7 w-7" />
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function ArchitectureLayout({ data }: ArchitectureLayoutProps) {
  if (data.left && data.right) {
    return (
      <div className="grid w-full grid-cols-3 items-stretch gap-6">
        <FlowColumn column={data.left} showConnectors={false} />
        <div className="flex items-center justify-center">
          <div className="center-statement whitespace-pre-line">{data.center}</div>
        </div>
        <FlowColumn column={data.right} showConnectors />
      </div>
    );
  }

  return <SimpleArchitecture nodes={data.nodes ?? []} />;
}
