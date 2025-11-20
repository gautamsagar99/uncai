export interface ToolRecommendation {
  name: string;
  description: string;
  useCase: string;
  category: string;
  link?: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface SearchResult {
  recommendations: ToolRecommendation[];
  rawText: string;
  groundingSources: GroundingSource[];
}

export enum SearchStatus {
  IDLE = 'IDLE',
  SEARCHING = 'SEARCHING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}
