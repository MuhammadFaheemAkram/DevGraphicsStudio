import type { CardContent } from '../types/post';

interface CardProps {
  title: string;
  body?: CardContent['body'];
  children?: React.ReactNode;
  className?: string;
}

export function Card({ title, body, children, className = '' }: CardProps) {
  return (
    <article className={`card-surface ${className}`}>
      <h2 className="card-title">{title}</h2>
      {Array.isArray(body) ? (
        <ul className="space-y-3 card-body">
          {body.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-post-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : body ? (
        <p className="card-body">{body}</p>
      ) : null}
      {children}
    </article>
  );
}
