import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-kotlin';
import 'prismjs/components/prism-dart';
import 'prismjs/components/prism-swift';
import type { SupportedLanguage } from '../types/post';

interface CodeBlockProps {
  code: string;
  language: SupportedLanguage;
  filename?: string;
}

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const grammar = Prism.languages[language] ?? Prism.languages.clike;
  const highlightedCode = Prism.highlight(code.trim(), grammar, language);

  return (
    <div className="code-shell">
      <div className="code-header">
        <span>{filename ?? `example.${language}`}</span>
        <span className="text-post-accent">{language}</span>
      </div>
      <pre className="code-block">
        <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
      </pre>
    </div>
  );
}
