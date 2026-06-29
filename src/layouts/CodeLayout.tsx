import { CodeBlock } from '../components/CodeBlock';
import type { CodeLayoutData } from '../types/post';

interface CodeLayoutProps {
  data: CodeLayoutData;
}

export function CodeLayout({ data }: CodeLayoutProps) {
  return (
    <div className="w-full space-y-5">
      <CodeBlock code={data.code} language={data.language} filename={data.filename} />
      {data.caption ? (
        <p className="center-statement text-left text-body">{data.caption}</p>
      ) : null}
    </div>
  );
}
