export type Language = 'en' | 'ar';
export type Currency = 'IQD' | 'QAR';

export type ProductCategory =
  | 'gpu'
  | 'cpu'
  | 'ram'
  | 'storage'
  | 'motherboard'
  | 'case'
  | 'cooling'
  | 'psu'
  | 'accessories';

export type AvailabilityStatus = 'in_stock' | 'out_of_stock' | 'pre_order';

export type SortOption = 'default' | 'price_asc' | 'price_desc' | 'newest' | 'best_sellers';

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  brand: string;
  model: string;
  category: ProductCategory;
  specs: string[];
  specsAr: string[];
  priceIqd: number;
  priceQar: number;
  discountPercent: number;
  contactForPrice: boolean;
  isReferencePrice: boolean;
  availability: AvailabilityStatus;
  imageUrl: string;
  description: string;
  descriptionAr: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
  createdAtMs?: number;
}

export type InquiryType = 'contact' | 'product' | 'partnership';
export type InquiryStatus = 'new' | 'reviewed' | 'replied';

export interface Inquiry {
  id: string;
  type: InquiryType;
  fullName: string;
  email: string;
  company?: string;
  productId?: string;
  productName?: string;
  currency: Currency;
  message: string;
  status: InquiryStatus;
  createdAtMs?: number;
}

export interface SiteSettings {
  heroHeadlineEn: string;
  heroHeadlineAr: string;
  heroSubtitleEn: string;
  heroSubtitleAr: string;
  expansionBannerEn: string;
  expansionBannerAr: string;
  expansionLocationEn: string;
  expansionLocationAr: string;
  expansionMessageEn: string;
  expansionMessageAr: string;
  expansionOpeningDate: string; // ISO date string YYYY-MM-DD or '' for TBD
}

export interface CategoryMeta {
  id: ProductCategory | 'all';
  labelEn: string;
  labelAr: string;
  subtitleEn: string;
  subtitleAr: string;
}

export interface CountdownParts {
  active: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}
