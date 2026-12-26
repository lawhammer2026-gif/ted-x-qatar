import React from 'react';
import { motion } from 'framer-motion';
import { IraqMapVisual } from './IraqMapVisual';
import { getUiCopy, PROFILE } from '../data/portfolioData';
import type { Language } from '../types';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const t = getUiCopy(lang);
  const isAr = lang === 'ar';

  return (
    <section
      id="about"
      className="border-b border-slate-800/70 bg-gradient-to-b from-[#071020] via-[#060C18] to-[#05070C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
              {t.about.kicker}
            </p>
            <h2
              className="mt-3 font-display text-balance font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: isAr ? 1.28 : 1.15 }}
            >
              {t.about.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {t.about.p1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              {t.about.p2}
            </p>

            {/* Clean key info strip (zero pill soup) */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-slate-800/90 pt-7 sm:grid-cols-3">
              {t.about.highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-slate-800 bg-[#0A1120] p-4 sm:p-5">
              <p className="text-xs font-semibold text-sky-300">{t.about.noteTitle}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {t.about.noteDesc}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {isAr ? PROFILE.ownerNameAr : PROFILE.ownerNameEn}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <IraqMapVisual lang={lang} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
