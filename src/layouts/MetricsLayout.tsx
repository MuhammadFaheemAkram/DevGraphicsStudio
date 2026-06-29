import { ArrowRightIcon } from '@heroicons/react/24/solid';
import type { MetricItem, MetricsLayoutData } from '../types/post';

interface MetricsLayoutProps {
  data: MetricsLayoutData;
}

function MetricRow({ metric }: { metric: MetricItem }) {
  return (
    <article className="metric-row">
      <h2 className="metric-label">{metric.label}</h2>
      <div className="metric-value metric-value-before">
        <span>Before</span>
        <strong>{metric.before}</strong>
      </div>
      <ArrowRightIcon className="metric-arrow" />
      <div className="metric-value metric-value-after">
        <span>After</span>
        <strong>{metric.after}</strong>
      </div>
    </article>
  );
}

export function MetricsLayout({ data }: MetricsLayoutProps) {
  return (
    <div className="metrics-layout">
      {data.metrics.map((metric) => (
        <MetricRow key={metric.label} metric={metric} />
      ))}
    </div>
  );
}
