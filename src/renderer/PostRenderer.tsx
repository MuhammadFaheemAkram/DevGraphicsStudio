import { forwardRef } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { QuoteCard } from '../components/QuoteCard';
import { Title } from '../components/Title';
import { ArchitectureLayout } from '../layouts/ArchitectureLayout';
import { BeforeAfterLayout } from '../layouts/BeforeAfterLayout';
import { ChecklistLayout } from '../layouts/ChecklistLayout';
import { CodeLayout } from '../layouts/CodeLayout';
import { ComparisonLayout } from '../layouts/ComparisonLayout';
import { DecisionMatrixLayout } from '../layouts/DecisionMatrixLayout';
import { FlowLayout } from '../layouts/FlowLayout';
import { MetricsLayout } from '../layouts/MetricsLayout';
import { PyramidLayout } from '../layouts/PyramidLayout';
import { QuoteHeroLayout } from '../layouts/QuoteHeroLayout';
import { ReflectionLayout } from '../layouts/ReflectionLayout';
import { TimelineLayout } from '../layouts/TimelineLayout';
import type { LinkedInPost } from '../types/post';

interface PostRendererProps {
  post: LinkedInPost;
}

export const PostRenderer = forwardRef<HTMLDivElement, PostRendererProps>(
  function PostRenderer({ post }, ref) {
    return (
      <main ref={ref} className="post-canvas">
        <Header />
        <section className="mt-9 shrink-0 space-y-5">
          <Title title={post.title} highlightWord={post.highlightWord} />
          {post.subtitle ? <p className="post-subtitle">{post.subtitle}</p> : null}
        </section>
        <section className="post-center">
          {post.layout === 'comparison' ? (
            <ComparisonLayout data={post.layoutData} />
          ) : null}
          {post.layout === 'architecture' ? (
            <ArchitectureLayout data={post.layoutData} />
          ) : null}
          {post.layout === 'flow' ? <FlowLayout data={post.layoutData} /> : null}
          {post.layout === 'code' ? <CodeLayout data={post.layoutData} /> : null}
          {post.layout === 'timeline' ? <TimelineLayout data={post.layoutData} /> : null}
          {post.layout === 'reflection' ? (
            <ReflectionLayout data={post.layoutData} />
          ) : null}
          {post.layout === 'beforeAfter' ? (
            <BeforeAfterLayout data={post.layoutData} />
          ) : null}
          {post.layout === 'decisionMatrix' ? (
            <DecisionMatrixLayout data={post.layoutData} />
          ) : null}
          {post.layout === 'pyramid' ? <PyramidLayout data={post.layoutData} /> : null}
          {post.layout === 'checklist' ? (
            <ChecklistLayout data={post.layoutData} />
          ) : null}
          {post.layout === 'metrics' ? <MetricsLayout data={post.layoutData} /> : null}
          {post.layout === 'quoteHero' ? (
            <QuoteHeroLayout data={post.layoutData} />
          ) : null}
        </section>
        <QuoteCard quote={post.quote} />
        <Footer postNumber={post.postNumber} />
      </main>
    );
  },
);
