import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpLeft, Cpu, Mail } from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';
import { PORTFOLIO_IMAGES } from '../data/assets';
import { getUiCopy, PROFILE } from '../data/portfolioData';
import type { Language } from '../types';

interface PortfolioHeroProps {
  lang: Language;
  onContact: () => void;
  onViewProjects: () => void;
}

export const PortfolioHero: React.FC<PortfolioHeroProps> = ({
  lang,
  onContact,
  onViewProjects,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const t = getUiCopy(lang);
  const isAr = lang === 'ar';

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800/60 bg-[#05070C]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_72%_45%,rgba(14,165,233,0.16),rgba(11,17,32,0.5)_52%,rgba(5,7,12,1)_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
      <ParticleBackground />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <p className="mb-5 text-xs font-semibold tracking-[0.12em] text-sky-400">
            {t.hero.kicker}
          </p>

          <h1
            className="font-display text-balance font-bold tracking-tight text-white"
            style={{
              fontSize: 'clamp(2.15rem, 4.1vw, 3.6rem)',
              lineHeight: isAr ? 1.24 : 1.08,
            }}
          >
            {t.hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t.hero.subhead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onContact}
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{t.hero.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={onViewProjects}
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors hover:border-sky-400/60 hover:bg-slate-800/80 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>{t.hero.secondaryCta}</span>
              {isAr ? (
                <ArrowUpLeft className="h-4 w-4 shrink-0 text-sky-400" />
              ) : (
                <ArrowDownRight className="h-4 w-4 shrink-0 text-sky-400" />
              )}
            </button>
          </div>

          <div className="mt-10 border-t border-slate-800/80 pt-5 text-xs text-slate-400">
            <span>{t.hero.metaLine}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-2xl border border-slate-700/60 bg-[#0A1120] shadow-[0_32px_80px_-24px_rgba(14,165,233,0.28)]">
            {!imgFailed ? (
              <img
                src={PORTFOLIO_IMAGES.heroRig}
                alt={
                  isAr
                    ? 'محطة عمل احترافية بتبريد مائي من أعمال TED X QATAR'
                    : 'Flagship custom liquid-cooled workstation by TED X QATAR'
                }
                onError={() => setImgFailed(true)}
                className="aspect-[16/10] w-full object-cover object-center lg:aspect-[16/11]"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0A152B] to-[#05070C] text-sky-400">
                <Cpu className="h-12 w-12 opacity-80" />
                <span className="font-display text-lg font-semibold text-white">{PROFILE.brand}</span>
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070C]/90 via-[#05070C]/40 to-transparent p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-200">
                <span className="font-medium">
                  {isAr ? PROFILE.ownerNameAr : PROFILE.ownerNameEn}
                </span>
                <span className="font-mono-tech text-sky-300">{PROFILE.brand}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
