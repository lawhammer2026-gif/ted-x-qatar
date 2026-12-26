import React from 'react';
import { Mail } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { CATEGORIES } from '../data/seedCatalog';
import { EXCLUSIVE_AGENT, getCopy } from '../data/copy';
import type { Language, ProductCategory } from '../types';

interface FooterProps {
  lang: Language;
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onSelectCategory, onOpenLegal }) => {
  const t = getCopy(lang);
  const isAr = lang === 'ar';

  const footerCategories = CATEGORIES.filter((c) => c.id !== 'all').slice(0, 6);

  return (
    <footer className="bg-[#04060A] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <BrandMark size="md" />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {t.footer.desc}
            </p>
            <p className="mt-3 text-xs font-medium text-sky-400">{t.slogan}</p>
          </div>

          {/* Categories Column */}
          <div>
            <h3 className="text-sm font-semibold text-white">{t.footer.categoriesTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerCategories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id as ProductCategory)}
                    className="cursor-pointer transition-colors hover:text-sky-300"
                  >
                    {isAr ? cat.labelAr : cat.labelEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Iraq Expansion Column */}
          <div>
            <h3 className="text-sm font-semibold text-white">{t.footer.expansionTitle}</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {t.footer.expansionNote}
            </p>
            <p className="mt-3 text-xs text-sky-300">
              {isAr ? 'بغداد — الكرادة، العراق' : 'Baghdad, Al-Karrada, Iraq'}
            </p>
          </div>

          {/* Exclusive Representative Column */}
          <div>
            <h3 className="text-sm font-semibold text-white">{t.footer.repTitle}</h3>
            <p dir="rtl" className="mt-4 text-sm font-semibold text-slate-200">
              {EXCLUSIVE_AGENT.nameAr}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {isAr ? EXCLUSIVE_AGENT.designationAr : EXCLUSIVE_AGENT.designationEn}
            </p>
            <a
              href={`mailto:${EXCLUSIVE_AGENT.email}`}
              dir="ltr"
              className="mt-4 inline-flex items-center gap-2 font-mono-tech text-xs text-sky-300 hover:text-sky-200 break-all"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span>{EXCLUSIVE_AGENT.email}</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal & Copyright Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="cursor-pointer transition-colors hover:text-slate-300"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="cursor-pointer transition-colors hover:text-slate-300"
            >
              {t.footer.terms}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
