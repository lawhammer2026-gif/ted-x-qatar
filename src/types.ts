export type Language = 'ar' | 'en';

export type ProjectCategory = 'all' | 'workstations' | 'hardware' | 'infrastructure' | 'branding';

export interface PortfolioProject {
  id: string;
  titleAr: string;
  titleEn: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabelAr: string;
  categoryLabelEn: string;
  year: string;
  clientAr: string;
  clientEn: string;
  summaryAr: string;
  summaryEn: string;
  detailsAr: string;
  detailsEn: string;
  highlightsAr: string[];
  highlightsEn: string[];
  tags: string[];
  image: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  items: string[];
}

export interface ServiceItem {
  index: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  deliverablesAr: string[];
  deliverablesEn: string[];
}

export interface ContactDraft {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}
