export type PostLayout =
  | 'comparison'
  | 'architecture'
  | 'flow'
  | 'code'
  | 'timeline'
  | 'reflection'
  | 'beforeAfter'
  | 'decisionMatrix'
  | 'pyramid'
  | 'checklist'
  | 'metrics'
  | 'quoteHero'
  | 'projectHero'
  | 'techStack'
  | 'folderTree'
  | 'projectOverview';

export type SupportedLanguage = 'kotlin' | 'java' | 'dart' | 'swift';

export interface PostNumber {
  current: number;
  total: number;
}

export interface CardContent {
  title: string;
  body: string | string[];
}

export interface ComparisonLayoutData {
  left: CardContent;
  right: CardContent;
  centerLabel?: string;
}

export interface ArchitectureColumn {
  title: string;
  items: string[];
}

export interface ArchitectureLayoutData {
  left?: ArchitectureColumn;
  right?: ArchitectureColumn;
  center?: string;
  nodes?: string[];
}

export interface FlowStep {
  label: string;
  detail?: string;
}

export interface FlowLayoutData {
  steps: FlowStep[];
}

export interface CodeLayoutData {
  language: SupportedLanguage;
  code: string;
  filename?: string;
  caption?: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  body: string;
}

export interface TimelineLayoutData {
  events: TimelineEvent[];
}

export interface ReflectionLayoutData {
  statement: string;
  points: string[];
}

export interface BeforeAfterLayoutData {
  beforeTitle: string;
  beforeItems: string[];
  afterTitle: string;
  afterItems: string[];
  transitionLabel?: string;
}

export interface DecisionOption {
  title: string;
  pros: string[];
  cons?: string[];
}

export interface DecisionMatrixLayoutData {
  question: string;
  options: DecisionOption[];
  decision: string;
}

export interface PyramidLevel {
  title: string;
  description?: string;
}

export interface PyramidLayoutData {
  levels: PyramidLevel[];
}

export interface ChecklistLayoutData {
  heading?: string;
  items: string[];
}

export interface MetricItem {
  label: string;
  before: string;
  after: string;
}

export interface MetricsLayoutData {
  metrics: MetricItem[];
}

export interface QuoteHeroLayoutData {
  heroStatement: string;
  supportText?: string;
  points?: string[];
}

export interface ProjectStats {
  stars?: number;
  commits?: number;
  version?: string;
}


export interface ProjectHeroLayoutData {
  description: string;
  purpose?: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  demoUrl?: string;
  stats?: ProjectStats;
  image?: string;
}

export interface TechStackCategory {
  title: string;
  technologies: string[];
}

export interface TechStackLayoutData {
  categories: TechStackCategory[];
}

export interface FolderNode {
  name: string;
  children?: FolderNode[];
  highlighted?: boolean;
  collapsed?: boolean;
  note?: string;
}

export interface FolderTreeLayoutData {
  roots: FolderNode[];
}

export interface ProjectOverviewLayoutData {
  folderTree: FolderNode[];
  architectureNodes: string[];
  techSummary: string[];
  notes: string[];
}

interface BasePost<L extends PostLayout, D> {
  title: string;
  highlightWord?: string;
  subtitle?: string;
  linkedinContent?: string;
  layout: L;
  quote: string;
  postNumber: PostNumber;
  layoutData: D;
}

export type ComparisonPost = BasePost<'comparison', ComparisonLayoutData>;
export type ArchitecturePost = BasePost<'architecture', ArchitectureLayoutData>;
export type FlowPost = BasePost<'flow', FlowLayoutData>;
export type CodePost = BasePost<'code', CodeLayoutData>;
export type TimelinePost = BasePost<'timeline', TimelineLayoutData>;
export type ReflectionPost = BasePost<'reflection', ReflectionLayoutData>;
export type BeforeAfterPost = BasePost<'beforeAfter', BeforeAfterLayoutData>;
export type DecisionMatrixPost = BasePost<'decisionMatrix', DecisionMatrixLayoutData>;
export type ProjectHeroPost = BasePost<'projectHero', ProjectHeroLayoutData>;
export type TechStackPost = BasePost<'techStack', TechStackLayoutData>;
export type FolderTreePost = BasePost<'folderTree', FolderTreeLayoutData>;
export type ProjectOverviewPost = BasePost<'projectOverview', ProjectOverviewLayoutData>;

export type PyramidPost = BasePost<'pyramid', PyramidLayoutData>;
export type ChecklistPost = BasePost<'checklist', ChecklistLayoutData>;
export type MetricsPost = BasePost<'metrics', MetricsLayoutData>;
export type QuoteHeroPost = BasePost<'quoteHero', QuoteHeroLayoutData>;

type PostContent =
  | ComparisonPost
  | ArchitecturePost
  | FlowPost
  | CodePost
  | TimelinePost
  | ReflectionPost
  | BeforeAfterPost
  | DecisionMatrixPost
  | PyramidPost
  | ChecklistPost
  | MetricsPost
  | QuoteHeroPost
  | ProjectHeroPost
  | TechStackPost
  | FolderTreePost
  | ProjectOverviewPost;

export type PostTemplate = 'v1' | 'v2';

export interface TemplateV1PostMetadata {
  /** The completed Android Comeback Journey template. */
  template?: 'v1';
}

export type TemplateV2PostMetadata = {
  /** The project portfolio template. */
  template: 'v2';
  /** Permanent series branding shown in the footer. */
  seriesName: string;
} &
  (
    | {
        /** Project metadata enables the compact badge in the top-right corner. */
        projectName: string;
        projectNumber: number;
      }
    | {
        /** Omit both fields to render V2 without a project badge. */
        projectName?: never;
        projectNumber?: never;
      }
  );

export type TemplateV1Post = PostContent & TemplateV1PostMetadata;
export type TemplateV2Post = PostContent & TemplateV2PostMetadata;

export type DevGraphicPost = TemplateV1Post | TemplateV2Post;

export type LinkedInPost = DevGraphicPost;
