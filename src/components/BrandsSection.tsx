import React from 'react';
import { getUiCopy, OFFICIAL_BRANDS } from '../data/portfolioData';
import type { Language } from '../types';

interface BrandsSectionProps {
  lang: Language;
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({ lang }) => {
  const t = getUiCopy(lang);
  const marqueeList = [...OFFICIAL_BRANDS, ...OFFICIAL_BRANDS];

  return (
    <section
      aria-label={t.brands.title}
      className="overflow-hidden border-b border-slate-800/70 bg-[#05070C] py-14"
    >
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
          {t.brands.kicker}
        </p>
        <h2 className="mt-2 font-display text-lg font-semibold text-white sm:text-xl">
          {t.brands.title}
        </h2>
      </div>

      <div className="relative mt-8 w-full overflow-hidden" dir="ltr">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#05070C] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#05070C] to-transparent"
        />

        <div className="animate-marquee items-center gap-12 px-6 py-3">
          {marqueeList.map((brand, idx) => (
            <div key={`${brand}-${idx}`} className="flex shrink-0 items-center justify-center px-2">
              <span className="font-display text-lg font-bold tracking-[0.1em] text-slate-400 transition-colors duration-200 hover:text-sky-300 sm:text-xl whitespace-nowrap">
                {brand.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
