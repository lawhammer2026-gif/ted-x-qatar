import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Handshake } from 'lucide-react';
import { getUiCopy, SKILL_GROUPS } from '../data/portfolioData';
import type { Language } from '../types';

interface SkillsSectionProps {
  lang: Language;
}

const ICONS = [Cpu, Handshake, Code2];

export const SkillsSection: React.FC<SkillsSectionProps> = ({ lang }) => {
  const t = getUiCopy(lang);
  const isAr = lang === 'ar';

  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 bg-[#05070C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
            {t.skills.kicker}
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            {t.skills.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {t.skills.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICONS[idx] ?? Cpu;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex flex-col rounded-2xl border border-slate-800/90 bg-[#0A1120] p-7 transition-colors hover:border-sky-500/40"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono-tech text-xs text-slate-600">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {isAr ? group.titleAr : group.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {isAr ? group.subtitleAr : group.subtitleEn}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5 text-sm text-slate-300">
                  {group.items.map((skill) => (
                    <li key={skill} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-sky-400"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
