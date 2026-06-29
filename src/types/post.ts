export type PostLayout =
  | 'comparison'
  | 'architecture'
  | 'flow'
  | 'code'
  | 'timeline'
  | 'reflection';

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

export type LinkedInPost =
  | ComparisonPost
  | ArchitecturePost
  | FlowPost
  | CodePost
  | TimelinePost
  | ReflectionPost;
