import { ChevronDownIcon } from '@heroicons/react/24/solid';
import type { FlowLayoutData } from '../types/post';

interface FlowLayoutProps {
  data: FlowLayoutData;
}

export function FlowLayout({ data }: FlowLayoutProps) {
  return (
    <div className="w-full max-w-[640px]">
      {data.steps.map((step, index) => (
        <div key={`${step.label}-${index}`}>
          <div className="flow-node">
            <div>{step.label}</div>
            {step.detail ? (
              <div className="mt-2 font-sans text-footer text-post-white">{step.detail}</div>
            ) : null}
          </div>
          {index < data.steps.length - 1 ? (
            <div className="flow-arrow">
              <ChevronDownIcon className="h-7 w-7" />
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
