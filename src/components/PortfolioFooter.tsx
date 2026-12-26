import React from 'react';
import { Mail } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { getUiCopy, PROFILE } from '../data/portfolioData';
import type { Language } from '../types';

interface PortfolioFooterProps {
  lang: Language;
  onJump: (sectionId: string) => void;
}

export const PortfolioFooter: React.FC<PortfolioFooterProps> = ({ lang, onJump }) => {
  const t = getUiCopy(lang);

  return (
    <footer className="bg-[#04060A] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <BrandMark size="md" />
            <p className="mt-3 text-sm text-slate-400">{t.footer.tagline}</p>
          </div>

          <nav
            aria-label={lang === 'ar' ? 'روابط التذييل' : 'Footer navigation'}
            className="flex flex-wrap items-center gap-6 text-sm"
          >
            {[
              { id: 'about', label: t.nav.about },
              { id: 'skills', label: t.nav.skills },
              { id: 'projects', label: t.nav.projects },
              { id: 'services', label: t.nav.services },
              { id: 'contact', label: t.nav.contact },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onJump(item.id);
                }}
                className="transition-colors hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={`mailto:${PROFILE.email}`}
            dir="ltr"
            className="inline-flex items-center gap-2 font-mono-tech text-xs text-sky-300 hover:text-sky-200 break-all"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span>{PROFILE.email}</span>
          </a>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.staticBadge}</p>
        </div>
      </div>
    </footer>
  );
};
