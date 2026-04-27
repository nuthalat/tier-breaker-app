export interface ProsCons {
  pros: string[];
  cons: string[];
}

export interface Comparison {
  options: string[];
  criteria: {
    name: string;
    values: string[];
  }[];
}

export interface SWOT {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface TieBreakerResult {
  recommendation: string;
  reasoning: string;
}

export interface DecisionAnalysis {
  prosCons: ProsCons;
  comparison?: Comparison;
  swot: SWOT;
  tieBreaker: TieBreakerResult;
}
