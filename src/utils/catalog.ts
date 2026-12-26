import type {
  CountdownParts,
  Currency,
  InquiryType,
  Product,
  ProductCategory,
  SortOption,
} from '../types';

export function getEffectivePrice(
  basePrice: number,
  discountPercent: number
): number {
  const safeBase = Number.isFinite(basePrice) && basePrice > 0 ? basePrice : 0;
  const safeDiscount = Math.min(90, Math.max(0, Number.isFinite(discountPercent) ? discountPercent : 0));
  if (safeDiscount === 0) return Math.round(safeBase);
  return Math.round(safeBase * (1 - safeDiscount / 100));
}

export function getProductPriceForCurrency(
  product: Pick<Product, 'priceIqd' | 'priceQar' | 'discountPercent'>,
  currency: Currency
): { original: number; effective: number } {
  const original = currency === 'IQD' ? product.priceIqd : product.priceQar;
  return {
    original,
    effective: getEffectivePrice(original, product.discountPercent),
  };
}

export function formatCurrency(amount: number, currency: Currency): string {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(rounded);
  return `${formatted} ${currency}`;
}

export interface FilterCatalogOptions {
  products: Product[];
  category: ProductCategory | 'all';
  searchQuery: string;
  sortBy: SortOption;
  currency: Currency;
}

export function filterAndSortProducts({
  products,
  category,
  searchQuery,
  sortBy,
  currency,
}: FilterCatalogOptions): Product[] {
  const query = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (category !== 'all' && product.category !== category) {
      return false;
    }
    if (!query) return true;
    const haystack = [
      product.name,
      product.nameAr,
      product.brand,
      product.model,
      product.category,
      ...product.specs,
      ...product.specsAr,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'price_asc':
      sorted.sort((a, b) => {
        if (a.contactForPrice && !b.contactForPrice) return 1;
        if (!a.contactForPrice && b.contactForPrice) return -1;
        return (
          getProductPriceForCurrency(a, currency).effective -
          getProductPriceForCurrency(b, currency).effective
        );
      });
      break;
    case 'price_desc':
      sorted.sort((a, b) => {
        if (a.contactForPrice && !b.contactForPrice) return 1;
        if (!a.contactForPrice && b.contactForPrice) return -1;
        return (
          getProductPriceForCurrency(b, currency).effective -
          getProductPriceForCurrency(a, currency).effective
        );
      });
      break;
    case 'newest':
      sorted.sort((a, b) => {
        if (a.isNewArrival !== b.isNewArrival) return a.isNewArrival ? -1 : 1;
        return (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0);
      });
      break;
    case 'best_sellers':
      sorted.sort((a, b) => {
        if (a.isBestSeller !== b.isBestSeller) return a.isBestSeller ? -1 : 1;
        return (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0);
      });
      break;
    default:
      break;
  }

  return sorted;
}

export function computeCountdown(isoDate: string, nowMs: number = Date.now()): CountdownParts {
  const trimmed = isoDate.trim();
  if (!trimmed) {
    return { active: false, days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const targetMs = Date.parse(trimmed.length === 10 ? `${trimmed}T00:00:00+03:00` : trimmed);
  if (Number.isNaN(targetMs)) {
    return { active: false, days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { active: true, days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { active: true, days, hours, minutes, seconds, isPast: false };
}

export const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export interface InquiryValidationInput {
  type: InquiryType;
  fullName: string;
  email: string;
  company?: string;
  message: string;
}

export function validateInquiryInput(input: InquiryValidationInput): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};
  const name = input.fullName.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2 || name.length > 120) {
    errors.fullName = 'Please enter your full name (2–120 characters).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.company && input.company.trim().length > 160) {
    errors.company = 'Company name must be 160 characters or fewer.';
  }
  if (message.length < 5 || message.length > 2000) {
    errors.message = 'Please enter a message between 5 and 2,000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateProductInput(input: {
  name: string;
  nameAr: string;
  brand: string;
  model: string;
  priceIqd: number;
  priceQar: number;
  discountPercent: number;
  imageUrl: string;
}): { valid: boolean; error: string | null } {
  if (input.name.trim().length < 2 || input.name.trim().length > 160) {
    return { valid: false, error: 'Product name (EN) must be 2–160 characters.' };
  }
  if (input.nameAr.trim().length < 2 || input.nameAr.trim().length > 160) {
    return { valid: false, error: 'Product name (AR) must be 2–160 characters.' };
  }
  if (input.brand.trim().length < 1 || input.brand.trim().length > 80) {
    return { valid: false, error: 'Brand is required (max 80 characters).' };
  }
  if (input.model.trim().length < 1 || input.model.trim().length > 120) {
    return { valid: false, error: 'Model is required (max 120 characters).' };
  }
  if (!Number.isFinite(input.priceIqd) || input.priceIqd < 0 || input.priceIqd > 500000000) {
    return { valid: false, error: 'Price (IQD) must be between 0 and 500,000,000.' };
  }
  if (!Number.isFinite(input.priceQar) || input.priceQar < 0 || input.priceQar > 5000000) {
    return { valid: false, error: 'Price (QAR) must be between 0 and 5,000,000.' };
  }
  if (!Number.isFinite(input.discountPercent) || input.discountPercent < 0 || input.discountPercent > 90) {
    return { valid: false, error: 'Discount must be between 0% and 90%.' };
  }
  if (input.imageUrl.trim().length > 600) {
    return { valid: false, error: 'Image URL must be 600 characters or fewer.' };
  }
  return { valid: true, error: null };
}

export function slugifyProductId(brand: string, model: string): string {
  const raw = `${brand}-${model}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const base = raw.slice(0, 96) || 'product';
  return base.replace(/[^a-z0-9_-]/g, '-');
}
