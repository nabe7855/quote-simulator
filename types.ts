
export type SiteType = 'corporate' | 'service' | 'portal' | 'matching' | 'ec' | 'lp';

export interface SiteTypeOption {
  id: SiteType;
  label: string;
  description: string;
  basePrice: number;
}

export type PageRange = '1-3' | '4-9' | '10-19' | '20-50' | '50+' | 'undecided';

export interface PageRangeOption {
  id: PageRange;
  label: string;
  avgPages: number;
  isRange: boolean;
}

export interface FunctionalFeature {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface AdditionalOption {
  id: string;
  label: string;
  description: string;
  price: number;
}

export type DeadlineType = 'standard' | 'urgent' | 'super-urgent';

export interface EstimateState {
  siteType: SiteType;
  pageRange: PageRange;
  hasCMS: boolean;
  isResponsive: boolean;
  hasPhotography: boolean;
  selectedFeatures: string[];
  selectedOptions: string[];
  deadline: DeadlineType;
}

export interface PriceBreakdownItem {
  label: string;
  price: number;
  description?: string;
}

export interface CalculationResult {
  total: number;
  minTotal: number;
  maxTotal: number;
  breakdown: PriceBreakdownItem[];
  multiplier: number;
}
