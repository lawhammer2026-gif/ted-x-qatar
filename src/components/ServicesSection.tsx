import React from 'react';
import { motion } from 'framer-motion';
import { getUiCopy, SERVICES } from '../data/portfolioData';
import type { Language } from '../types';

interface ServicesSectionProps {
  lang: Language;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang }) => {
  const t = getUiCopy(lang);
  const isAr = lang === 'ar';

  return (
    <section
      id="services"
      className="border-b border-slate-800/70 bg-[#05070C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
            {t.services.kicker}
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            {t.services.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {t.services.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="flex flex-col rounded-2xl border border-slate-800/90 bg-[#0A1120] p-7 transition-colors hover:border-sky-500/40"
            >
              <span className="font-mono-tech text-xs font-semibold text-sky-400">
                {service.index}.
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                {isAr ? service.titleAr : service.titleEn}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {isAr ? service.descAr : service.descEn}
              </p>

              <div className="mt-auto pt-6">
                <div className="border-t border-slate-800/80 pt-4 text-xs text-slate-300">
                  {(isAr ? service.deliverablesAr : service.deliverablesEn).join(' · ')}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
