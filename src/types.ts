export type PageId =
  | 'home'
  | 'solutions'
  | 'rural'
  | 'initiatives'
  | 'startups'
  | 'research'
  | 'news'
  | 'about'
  | 'assistant'
  | 'contact';

export type SolutionCategory =
  | 'All'
  | 'Diagnostics'
  | 'Clinical Care'
  | 'Operations'
  | 'Research';

export type ArtworkKind =
  | 'assistant'
  | 'analytics'
  | 'drug-discovery'
  | 'personalized'
  | 'telemedicine';

export interface SolutionItem {
  id: string;
  title: string;
  category: Exclude<SolutionCategory, 'All'>;
  shortDescription: string;
  overview: string;
  image?: string;
  artworkKind?: ArtworkKind;
  indianContext: string;
  workflowSteps: string[];
  considerations: string[];
  relatedStartups: string[];
  suggestedPrompt: string;
}

export interface KpiStat {
  id: string;
  label: string;
  numericValue: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  unit: string;
  timeframe: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface AbhaYearlyPoint {
  year: string;
  accountsCrore: number;
  note: string;
}

export interface RuralPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  fieldExample: string;
  enablers: string[];
}

export interface RuralScenario {
  id: string;
  label: string;
  challenge: string;
  spokeStep: string;
  aiRole: string;
  hubStep: string;
  recordStep: string;
  note: string;
}

export interface GovernmentInitiative {
  id: string;
  name: string;
  acronym: string;
  agency: string;
  focusType: 'Digital Infrastructure' | 'Public Health Assurance' | 'National Health Program' | 'Telemedicine Platform' | 'Research & AI Ecosystem';
  description: string;
  aiRelationNote: string;
  verifiedMetrics: string[];
  officialUrl: string;
  portalLabel: string;
}

export interface StartupItem {
  id: string;
  name: string;
  monogram: string;
  hq: string;
  category: string;
  type: 'Startup' | 'Non-Profit AI Institute' | 'MedTech Company';
  flagshipProduct: string;
  description: string;
  website: string;
  accentTone: 'teal' | 'navy' | 'slate';
}

export interface ResearchPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  indiaHighlight: string;
  keyAreas: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  dateLabel: string;
  category: 'Policy' | 'Clinical AI' | 'Telemedicine' | 'Research';
  summary: string;
  sourceUrl: string;
  sourceActionLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface SearchEntry {
  id: string;
  title: string;
  type: 'Solution' | 'Initiative' | 'Startup' | 'Rural Health' | 'Research' | 'News' | 'FAQ';
  snippet: string;
  targetPage: PageId;
  itemId?: string;
}
