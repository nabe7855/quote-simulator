
import { EstimateState, CalculationResult, PriceBreakdownItem } from '../types';
import { SITE_TYPES, PAGE_RANGES, CORE_PRICES, FUNCTIONAL_FEATURES, ADDITIONAL_OPTIONS, DEADLINES } from '../constants';

export const calculateEstimate = (state: EstimateState): CalculationResult => {
  const breakdown: PriceBreakdownItem[] = [];
  let total = 0;

  // 1. Base Price (Site Type)
  const siteType = SITE_TYPES.find(t => t.id === state.siteType);
  if (siteType) {
    total += siteType.basePrice;
    breakdown.push({
      label: `基本ディレクション・企画費 (${siteType.label})`,
      price: siteType.basePrice,
      description: siteType.description
    });
  }

  // 2. Page Costs
  const pageRange = PAGE_RANGES.find(p => p.id === state.pageRange);
  if (pageRange) {
    const topPrice = CORE_PRICES.TOP_PAGE;
    const subPagesCount = Math.max(0, pageRange.avgPages - 1);
    const subPrice = subPagesCount * CORE_PRICES.SUB_PAGE;
    
    total += topPrice;
    breakdown.push({ label: 'トップページ制作', price: topPrice });
    
    if (subPagesCount > 0) {
      total += subPrice;
      breakdown.push({ label: `下層ページ制作 (${subPagesCount}ページ想定)`, price: subPrice });
    }
  }

  // 3. Core Options
  if (state.hasCMS) {
    total += CORE_PRICES.CMS;
    breakdown.push({ label: 'CMS導入 (更新機能)', price: CORE_PRICES.CMS });
  }
  
  if (state.hasPhotography) {
    total += CORE_PRICES.PHOTO;
    breakdown.push({ label: '写真撮影', price: CORE_PRICES.PHOTO });
  }

  // 4. Functional Features
  state.selectedFeatures.forEach(fid => {
    const feature = FUNCTIONAL_FEATURES.find(f => f.id === fid);
    if (feature) {
      total += feature.price;
      breakdown.push({ label: feature.label, price: feature.price, description: feature.description });
    }
  });

  // 5. Additional Options
  state.selectedOptions.forEach(oid => {
    const option = ADDITIONAL_OPTIONS.find(o => o.id === oid);
    if (option) {
      total += option.price;
      breakdown.push({ label: option.label, price: option.price, description: option.description });
    }
  });

  // 6. Deadline Multiplier
  const deadline = DEADLINES.find(d => d.id === state.deadline) || DEADLINES[0];
  const preDeadlineTotal = total;
  total = Math.floor(total * deadline.multiplier);
  
  if (deadline.multiplier > 1) {
    breakdown.push({ 
      label: `短納期割増 (${deadline.label})`, 
      price: total - preDeadlineTotal 
    });
  }

  // Calculate Range
  const isVague = pageRange?.isRange || state.pageRange === 'undecided';
  const rangeMargin = isVague ? 0.3 : 0.15;
  const minTotal = Math.floor(total * (1 - rangeMargin));
  const maxTotal = Math.floor(total * (1 + rangeMargin));

  return {
    total,
    minTotal,
    maxTotal,
    breakdown,
    multiplier: deadline.multiplier
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY', maximumFractionDigits: 0 }).format(amount);
};
