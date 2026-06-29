import type { TimelineLayoutData } from '../types/post';

interface TimelineLayoutProps {
  data: TimelineLayoutData;
}

export function TimelineLayout({ data }: TimelineLayoutProps) {
  return (
    <div className="timeline-wrap">
      <div className="timeline-line">
        {data.events.map((event) => (
          <article key={`${event.time}-${event.title}`} className="timeline-card">
            <span className="timeline-dot" />
            <div className="timeline-time">{event.time}</div>
            <div>
              <h2 className="timeline-title">{event.title}</h2>
              <p className="timeline-body">{event.body}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
