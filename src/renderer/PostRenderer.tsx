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
import { FolderTreeLayout } from '../layouts/FolderTreeLayout';
import { ProjectHeroLayout } from '../layouts/ProjectHeroLayout';
import { ProjectOverviewLayout } from '../layouts/ProjectOverviewLayout';
import { TechStackLayout } from '../layouts/TechStackLayout';
import { PitfallLayout } from '../layouts/PitfallLayout';
import { DataModelLayout } from '../layouts/DataModelLayout';
import { ChartShowcaseLayout } from '../layouts/ChartShowcaseLayout';
import { StatHighlightLayout } from '../layouts/StatHighlightLayout';
import { StateMachineLayout } from '../layouts/StateMachineLayout';
import { SequenceLayout } from '../layouts/SequenceLayout';
import { CalendarHeatLayout } from '../layouts/CalendarHeatLayout';
import { HierarchyProgressLayout } from '../layouts/HierarchyProgressLayout';
import { FanOutLayout } from '../layouts/FanOutLayout';
import type { RenderablePost } from '../types/post';

interface PostRendererProps {
  post: RenderablePost;
}

function assertNever(value: never): never {
  throw new Error(`Unsupported post layout: ${JSON.stringify(value)}`);
}

function renderLayout(post: RenderablePost) {
  switch (post.layout) {
    case 'comparison':
      return <ComparisonLayout data={post.layoutData} />;
    case 'architecture':
      return <ArchitectureLayout data={post.layoutData} />;
    case 'flow':
      return <FlowLayout data={post.layoutData} />;
    case 'code':
      return <CodeLayout data={post.layoutData} />;
    case 'timeline':
      return <TimelineLayout data={post.layoutData} />;
    case 'reflection':
      return <ReflectionLayout data={post.layoutData} />;
    case 'beforeAfter':
      return <BeforeAfterLayout data={post.layoutData} />;
    case 'decisionMatrix':
      return <DecisionMatrixLayout data={post.layoutData} />;
    case 'pyramid':
      return <PyramidLayout data={post.layoutData} />;
    case 'checklist':
      return <ChecklistLayout data={post.layoutData} />;
    case 'metrics':
      return <MetricsLayout data={post.layoutData} />;
    case 'quoteHero':
      return <QuoteHeroLayout data={post.layoutData} />;
    case 'projectHero':
      return <ProjectHeroLayout data={post.layoutData} />;
    case 'techStack':
      return <TechStackLayout data={post.layoutData} />;
    case 'folderTree':
      return <FolderTreeLayout data={post.layoutData} />;
    case 'projectOverview':
      return <ProjectOverviewLayout data={post.layoutData} />;
    case 'pitfall':
      return <PitfallLayout data={post.layoutData} />;
    case 'dataModel':
      return <DataModelLayout data={post.layoutData} />;
    case 'chartShowcase':
      return <ChartShowcaseLayout data={post.layoutData} />;
    case 'statHighlight':
      return <StatHighlightLayout data={post.layoutData} />;
    case 'stateMachine':
      return <StateMachineLayout data={post.layoutData} />;
    case 'sequence':
      return <SequenceLayout data={post.layoutData} />;
    case 'calendarHeat':
      return <CalendarHeatLayout data={post.layoutData} />;
    case 'hierarchyProgress':
      return <HierarchyProgressLayout data={post.layoutData} />;
    case 'fanOut':
      return <FanOutLayout data={post.layoutData} />;
    default:
      return assertNever(post);
  }
}

export const PostRenderer = forwardRef<HTMLDivElement, PostRendererProps>(
  function PostRenderer({ post }, ref) {
    const accessibleTitle = post.title.replace(/\s+/g, ' ').trim();
    const isV2 = post.template === 'v2';

    return (
      <main ref={ref} className="post-canvas" aria-label={`${accessibleTitle} social graphic`}>
        <Header
          template={post.template}
          project={
            isV2 && post.projectName && typeof post.projectNumber === 'number'
              ? { projectName: post.projectName, projectNumber: post.projectNumber }
              : undefined
          }
        />
        <section className="mt-9 shrink-0 space-y-5">
          <Title title={post.title} highlightWord={post.highlightWord} />
          {post.subtitle ? <p className="post-subtitle">{post.subtitle}</p> : null}
        </section>
        <section className="post-center">
          {renderLayout(post)}
        </section>
        <QuoteCard quote={post.quote} />
        <Footer postNumber={post.postNumber} template={post.template} seriesName={post.seriesName} />
      </main>
    );
  },
);
