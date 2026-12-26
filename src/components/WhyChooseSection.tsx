import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Cpu,
  Globe2,
  Headphones,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { getCopy } from '../data/copy';
import type { Language } from '../types';

interface WhyChooseSectionProps {
  lang: Language;
}

const ICONS = [ShieldCheck, Layers, Award, Headphones, Cpu, Globe2];

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ lang }) => {
  const t = getCopy(lang);

  return (
    <section
      id="why-choose"
      className="border-b border-slate-800/70 bg-[#070D19] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
            {t.why.kicker}
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
          >
            {t.why.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {t.why.subtitle}
          </p>
        </div>

        {/* Asymmetric Bento Grid (no repetitive cookie-cutter box stacks) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.why.features.map((feat, idx) => {
            const Icon = ICONS[idx] ?? ShieldCheck;
            const spanClass = idx === 0 || idx === 5 ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={`group rounded-xl border border-slate-800/90 bg-[#0A1120] p-6 sm:p-7 transition-colors duration-200 hover:border-sky-500/40 ${spanClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400 transition-colors group-hover:bg-sky-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono-tech text-xs text-slate-600">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
