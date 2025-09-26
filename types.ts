// FIX: Removed self-import of `PlanTask` which was causing a conflict with its local declaration.
export interface WizardData {
  url: string;
  location: string;
  industry: string;
  goal: 'visits' | 'sales' | 'leads';
  budget: number;
  competitors: string[];
  customerProfile: string;
}

// --- NEW STRATEGY INTERFACES ---

export interface ProductContentSummary {
  title: string;
  summary: string;
}

export interface ExecutiveSummary {
  title: string;
  overview: string;
  vision: string;
  mission: string;
  kpis: string[];
}

export interface MarketResearch {
  title: string;
  competitorBenchmarking: Array<{
    name: string;
    strengths: string;
    weaknesses: string;
    contentStrategy: string;
  }>;
  competitiveAdvantages: string[];
}

export interface TargetAudience {
  title: string;
  personas: Array<{
    name: string;
    demographics: string;
    psychographics: string;
    needs: string;
  }>;
  customerJourney: {
    awareness: string;
    consideration: string;
    purchase: string;
    loyalty: string;
  };
}

export interface BrandPositioning {
  title: string;
  usp: string;
  brandVocabulary: string[];
  keywords: string[];
  toneOfVoice: string;
  representativeSentences: string[];
}

export interface WebsiteOptimization {
  title: string;
  recommendations: string[];
}

export interface TrafficGeneration {
  title: string;
  channels: Array<{
    name: string;
    description: string;
  }>;
}

export interface AcquisitionAndEngagement {
  title: string;
  strategies: string[];
}

export interface RetentionAndLoyalty {
  title: string;
  programs: string[];
}

export interface AnalyticsAndMeasurement {
  title: string;
  kpis: Array<{
    metric: string;
    description: string;
  }>;
  tools: string[];
}

export interface Strategy {
  productContentSummary: ProductContentSummary;
  executiveSummary: ExecutiveSummary;
  marketResearch: MarketResearch;
  targetAudience: TargetAudience;
  brandPositioning: BrandPositioning;
  websiteOptimization: WebsiteOptimization;
  trafficGeneration: TrafficGeneration;
  acquisitionAndEngagement: AcquisitionAndEngagement;
  retentionAndLoyalty: RetentionAndLoyalty;
  analyticsAndMeasurement: AnalyticsAndMeasurement;
}

// --- NEW CREATIVE INTERFACES ---

export interface AdSet {
  headline: string;
  description: string;
  imageConcept: string;
}

export interface EmailCopy {
  subject: string;
  body: string;
  purpose: string;
}

export interface CreativeContent {
  adSets: AdSet[];
  emails: EmailCopy[];
}


// --- EXISTING & UPDATED TYPES ---

export interface PlanTask {
  week: number;
  channel: string;
  taskTitle: string;
  taskDescription: string;
  creativeSuggestions: string[];
}

export interface MarketingResult {
  strategy: Strategy;
  plan: PlanTask[];
  creative: CreativeContent;
}

export type Language = 'en' | 'ar';

export type LocalizedStrings = {
  [key: string]: {
    en: string;
    ar: string;
  };
};

export enum AppView {
  LANDING,
  WIZARD,
  GENERATING,
  RESULTS,
}