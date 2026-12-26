import React from 'react';
import { OFFICIAL_BRANDS } from '../data/seedCatalog';
import { getCopy } from '../data/copy';
import type { Language } from '../types';

interface BrandsSectionProps {
  lang: Language;
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({ lang }) => {
  const t = getCopy(lang);
  // Duplicate array for seamless infinite CSS horizontal marquee
  const marqueeList = [...OFFICIAL_BRANDS, ...OFFICIAL_BRANDS];

  return (
    <section
      id="brands"
      className="overflow-hidden border-b border-slate-800/70 bg-[#05070C] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
            {t.brands.kicker}
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)' }}
          >
            {t.brands.title}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
            {t.brands.subtitle}
          </p>
        </div>
      </div>

      {/* Horizontal slider with edge fade masks */}
      <div className="relative mt-10 w-full overflow-hidden" dir="ltr">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#05070C] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#05070C] to-transparent"
        />

        <div className="animate-marquee items-center gap-12 px-6 py-4">
          {marqueeList.map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="flex shrink-0 items-center justify-center px-3"
            >
              <span className="font-display text-xl font-bold tracking-[0.1em] text-slate-400 transition-colors duration-200 hover:text-sky-300 sm:text-2xl whitespace-nowrap">
                {brand.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
