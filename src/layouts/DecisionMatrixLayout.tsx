import { CheckIcon } from '@heroicons/react/24/solid';
import type { DecisionMatrixLayoutData, DecisionOption } from '../types/post';

interface DecisionMatrixLayoutProps {
  data: DecisionMatrixLayoutData;
}

function DecisionOptionCard({ option }: { option: DecisionOption }) {
  return (
    <article className="decision-option-card">
      <h2 className="decision-option-title">{option.title}</h2>
      <div className="decision-list-group">
        <p className="decision-list-label">Pros</p>
        <ul className="decision-list">
          {option.pros.map((item) => (
            <li key={item} className="decision-list-item">
              <CheckIcon className="decision-icon" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      {option.cons?.length ? (
        <div className="decision-list-group">
          <p className="decision-list-label">Trade-offs</p>
          <ul className="decision-list">
            {option.cons.map((item) => (
              <li key={item} className="decision-list-item">
                <span className="decision-dash" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}

export function DecisionMatrixLayout({ data }: DecisionMatrixLayoutProps) {
  return (
    <div className="decision-layout">
      <div className="decision-question">{data.question}</div>
      <div className="decision-options">
        {data.options.map((option) => (
          <DecisionOptionCard key={option.title} option={option} />
        ))}
      </div>
      <div className="decision-final">
        <span className="decision-final-label">Decision</span>
        <p>{data.decision}</p>
      </div>
    </div>
  );
}
