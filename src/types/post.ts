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
  | 'quoteHero';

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

interface BasePost<L extends PostLayout, D> {
  title: string;
  highlightWord?: string;
  subtitle?: string;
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
export type PyramidPost = BasePost<'pyramid', PyramidLayoutData>;
export type ChecklistPost = BasePost<'checklist', ChecklistLayoutData>;
export type MetricsPost = BasePost<'metrics', MetricsLayoutData>;
export type QuoteHeroPost = BasePost<'quoteHero', QuoteHeroLayoutData>;

export type DevGraphicPost =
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
  | QuoteHeroPost;

export type LinkedInPost = DevGraphicPost;
