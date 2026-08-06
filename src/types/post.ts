import type { PostTemplate, ProjectMeta } from './project';

export type { PostTemplate, ProjectMeta };

/** Every layout the renderer understands. */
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

/** Languages Prism is configured to highlight. */
export type SupportedLanguage = 'kotlin' | 'java' | 'dart' | 'swift';

export interface PostNumber {
  current: number;
  total: number;
}

/* ------------------------------------------------------------------ layout data */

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
  /** Simple single-column vertical flow (UI -> ViewModel -> …). */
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

/** Union of every layout's data shape (used for editor defaults). */
export type AnyLayoutData =
  | ComparisonLayoutData
  | ArchitectureLayoutData
  | FlowLayoutData
  | CodeLayoutData
  | TimelineLayoutData
  | ReflectionLayoutData
  | BeforeAfterLayoutData
  | DecisionMatrixLayoutData
  | PyramidLayoutData
  | ChecklistLayoutData
  | MetricsLayoutData
  | QuoteHeroLayoutData
  | ProjectHeroLayoutData
  | TechStackLayoutData
  | FolderTreeLayoutData
  | ProjectOverviewLayoutData;

/* ------------------------------------------------------------------ post model */

interface BasePost<L extends PostLayout, D> {
  /** The eye-catching hook. Use \n for explicit line breaks. */
  title: string;
  /** One word (or phrase) inside the title rendered in the accent colour. */
  highlightWord?: string;
  subtitle?: string;
  layout: L;
  /** Always-present quote near the bottom of the canvas. */
  quote: string;
  layoutData: D;
  /**
   * Ready-to-publish LinkedIn caption (plain text + hashtags). Shown in the
   * studio beside the graphic with a copy button; it is NEVER part of the
   * exported image. Keep it LinkedIn-friendly: no markdown (bold/italic/
   * bullets) — use line breaks, emojis, and arrows for structure.
   */
  linkedinContent?: string;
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
export type ProjectHeroPost = BasePost<'projectHero', ProjectHeroLayoutData>;
export type TechStackPost = BasePost<'techStack', TechStackLayoutData>;
export type FolderTreePost = BasePost<'folderTree', FolderTreeLayoutData>;
export type ProjectOverviewPost = BasePost<'projectOverview', ProjectOverviewLayoutData>;

/** Discriminated union of post *content* (no project metadata). */
export type PostContent =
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

/**
 * What a post file authors. Just the content — the post's number is derived
 * from its position in the project, so override `postNumber` only for special
 * cases (already-published numbering that must not shift, a bridge post, …).
 */
export type PostDraft = PostContent & {
  id?: string;
  postNumber?: PostNumber;
};

/** Project identity injected into every post at load time. */
export interface ResolvedProjectFields {
  id: string;
  postNumber: PostNumber;
  /** Canvas template, inherited from the project. */
  template: PostTemplate;
  /** Footer series line. */
  seriesName: string;
  /** Top-right badge (v2 projects only). */
  projectName?: string;
  projectNumber?: number;
  /** The full project metadata, for layouts and the editor. */
  project: ProjectMeta;
}

/**
 * A fully-resolved post: content + project identity. This is what the renderer
 * and the editor consume. Because it's `PostContent & (…)`, the `layout`
 * discriminant still narrows `layoutData`.
 */
export type RenderablePost = PostContent & ResolvedProjectFields;

/** A project plus its resolved posts. */
export interface Project {
  meta: ProjectMeta;
  posts: RenderablePost[];
}
