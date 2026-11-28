export interface PriceRangeOption {
  value: string;
  label: string;
  min: number;
  max: number | null;
  minInclusive: boolean;
  maxInclusive: boolean;
}

export const PRICE_RANGE_OPTIONS: PriceRangeOption[] = [
  { value: 'all', label: 'ALL PRICES', min: 0, max: null, minInclusive: true, maxInclusive: true },
  { value: '0-2k', label: '₹0 – ₹2K', min: 0, max: 2000, minInclusive: true, maxInclusive: true },
  { value: '3k-5k', label: '₹3K – ₹5K', min: 3000, max: 5000, minInclusive: true, maxInclusive: false },
  { value: '5k-7k', label: '₹5K – ₹7K', min: 5000, max: 7000, minInclusive: true, maxInclusive: false },
  { value: '7k-10k', label: '₹7K – ₹10K', min: 7000, max: 10000, minInclusive: true, maxInclusive: false },
  { value: '10k-12k', label: '₹10K – ₹12K', min: 10000, max: 12000, minInclusive: true, maxInclusive: false },
  { value: '12k-16k', label: '₹12K – ₹16K', min: 12000, max: 16000, minInclusive: true, maxInclusive: false },
  { value: '16k-20k', label: '₹16K – ₹20K', min: 16000, max: 20000, minInclusive: true, maxInclusive: false },
  { value: '20k-30k', label: '₹20K – ₹30K', min: 20000, max: 30000, minInclusive: true, maxInclusive: false },
  { value: '30k-50k', label: '₹30K – ₹50K', min: 30000, max: 50000, minInclusive: true, maxInclusive: false },
  { value: '50k-80k', label: '₹50K – ₹80K', min: 50000, max: 80000, minInclusive: true, maxInclusive: true },
  { value: '80k-plus', label: '₹80K+', min: 80000, max: null, minInclusive: false, maxInclusive: true },
];

export function normalizePrice(raw: unknown): number | null {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 0) {
    return raw;
  }
  if (typeof raw === 'string') {
    const cleaned = raw.replace(/[^0-9.]/g, '');
    if (!cleaned) return null;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  }
  return null;
}

export function matchesPriceRange(rawPrice: unknown, rangeValue?: string | null): boolean {
  if (!rangeValue || rangeValue === 'all') return true;

  const price = normalizePrice(rawPrice);
  if (price === null) return false;

  const option = PRICE_RANGE_OPTIONS.find((opt) => opt.value === rangeValue);
  if (option) {
    const meetsMin = option.minInclusive ? price >= option.min : price > option.min;
    const meetsMax =
      option.max === null
        ? true
        : option.maxInclusive
        ? price <= option.max
        : price < option.max;
    return meetsMin && meetsMax;
  }

  // Legacy range fallbacks if passed via URL
  if (rangeValue === 'under10k' || rangeValue === 'under-5000') return price < 10000;
  if (rangeValue === '10kto50k') return price >= 10000 && price <= 50000;
  if (rangeValue === '50kto200k') return price > 50000 && price <= 200000;
  if (rangeValue === 'above200k') return price > 200000;

  return true;
}
