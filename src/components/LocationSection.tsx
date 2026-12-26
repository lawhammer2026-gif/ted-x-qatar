import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { IraqMapVisual } from './IraqMapVisual';
import { getCopy } from '../data/copy';
import type { Language } from '../types';

interface LocationSectionProps {
  lang: Language;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ lang }) => {
  const t = getCopy(lang);

  return (
    <section
      id="location"
      className="border-b border-slate-800/70 bg-[#05070C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
              {t.location.kicker}
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)' }}
            >
              {t.location.title}
            </h2>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-cyan-300">
              <Clock className="h-4 w-4 shrink-0" />
              <span>{t.location.status}</span>
            </div>

            <div className="mt-4 flex items-center gap-2.5 text-xl font-semibold text-white">
              <MapPin className="h-5 w-5 shrink-0 text-sky-400" />
              <span>{t.location.headline}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              {t.location.desc}
            </p>

            <p className="mt-5 border-t border-slate-800/80 pt-5 text-xs text-slate-500">
              {t.location.noAddressNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <IraqMapVisual lang={lang} compact />
          </div>
        </div>
      </div>
    </section>
  );
};
