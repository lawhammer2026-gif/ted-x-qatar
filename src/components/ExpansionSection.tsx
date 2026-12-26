import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarClock, MapPin, ArrowUpRight } from 'lucide-react';
import { IraqMapVisual } from './IraqMapVisual';
import { getCopy } from '../data/copy';
import { computeCountdown } from '../utils/catalog';
import type { Language, SiteSettings } from '../types';

interface ExpansionSectionProps {
  lang: Language;
  settings: SiteSettings;
  onRegisterInterest: () => void;
}

export const ExpansionSection: React.FC<ExpansionSectionProps> = ({
  lang,
  settings,
  onRegisterInterest,
}) => {
  const t = getCopy(lang);
  const isAr = lang === 'ar';
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!settings.expansionOpeningDate.trim()) return;
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [settings.expansionOpeningDate]);

  const countdown = computeCountdown(settings.expansionOpeningDate, nowMs);

  const bannerTitle = isAr ? settings.expansionBannerAr : settings.expansionBannerEn;
  const locationLine = isAr ? settings.expansionLocationAr : settings.expansionLocationEn;
  const message = isAr ? settings.expansionMessageAr : settings.expansionMessageEn;

  return (
    <section
      id="expansion"
      className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-[#071020] via-[#060C18] to-[#05070C] py-20 lg:py-24"
    >
      {/* Subtle architectural accent band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[760px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Announcement Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.12em] text-sky-400">
              <span>{t.expansion.kicker}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-cyan-300">{t.expansion.badge}</span>
            </div>

            <h2
              className="mt-4 font-display text-balance font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3.3vw, 2.85rem)', lineHeight: isAr ? 1.25 : 1.1 }}
            >
              {bannerTitle}
            </h2>

            <div className="mt-5 flex items-center gap-2.5 text-base font-semibold text-sky-300 sm:text-lg">
              <MapPin className="h-5 w-5 shrink-0 text-cyan-400" />
              <span>{locationLine}</span>
            </div>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              {message}
            </p>

            {/* Dual-language sub-announcement aligned with column flow */}
            <p
              className={`mt-3 text-sm font-medium text-slate-300/90 ${
                isAr ? 'text-right' : 'text-left'
              }`}
              dir={isAr ? 'ltr' : 'rtl'}
            >
              {isAr ? settings.expansionLocationEn : settings.expansionLocationAr}
            </p>

            {/* Countdown or Official TBD Placeholder */}
            <div className="mt-8 rounded-xl border border-slate-800 bg-[#0B1324]/90 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
                <CalendarClock className="h-4 w-4 shrink-0" />
                <span>
                  {countdown.active && !countdown.isPast
                    ? t.expansion.countdownLabel
                    : t.expansion.tbdTitle}
                </span>
              </div>

              {countdown.active && !countdown.isPast ? (
                <div className="mt-4 grid grid-cols-4 gap-3 text-center">
                  {[
                    { label: t.expansion.days, val: countdown.days },
                    { label: t.expansion.hours, val: countdown.hours },
                    { label: t.expansion.minutes, val: countdown.minutes },
                    { label: t.expansion.seconds, val: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-lg border border-slate-800 bg-[#060B15] py-3"
                    >
                      <div className="font-mono-tech text-2xl font-semibold text-white sm:text-3xl">
                        {String(unit.val).padStart(2, '0')}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">{unit.label}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {t.expansion.tbdDesc}
                </p>
              )}

              <p className="mt-3 text-xs text-slate-500">{t.expansion.supportingNote}</p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onRegisterInterest}
                className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <span>{t.expansion.notifyBtn}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </motion.div>

          {/* Animated Iraq Map Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex items-center lg:col-span-6"
          >
            <IraqMapVisual lang={lang} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
