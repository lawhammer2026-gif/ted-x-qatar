import React from 'react';
import { motion } from 'framer-motion';
import type { Language } from '../types';

interface IraqMapVisualProps {
  lang: Language;
  compact?: boolean;
}

/**
 * Stylized vector silhouette of Iraq with Baghdad & Al-Karrada highlighted
 * using an animated electric-blue location pin. Intentionally omits street addresses.
 */
export const IraqMapVisual: React.FC<IraqMapVisualProps> = ({ lang, compact = false }) => {
  const isAr = lang === 'ar';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-b from-[#071121] via-[#060D1A] to-[#05070C] ${
        compact ? 'aspect-[4/3] p-5' : 'aspect-[4/3] sm:aspect-[5/4] p-6 sm:p-8'
      }`}
    >
      {/* Subtle radar grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60" />

      {/* Top coordinate readout labels (region names only, no fabricated street address) */}
      <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono-tech uppercase tracking-wider text-sky-300/90">
          {isAr ? 'العراق · بغداد' : 'IRAQ · BAGHDAD'}
        </span>
        <span className="font-mono-tech text-slate-400">33.31° N · 44.36° E</span>
      </div>

      {/* Stylized Iraq silhouette SVG */}
      <svg
        viewBox="0 0 420 380"
        className="relative z-10 mx-auto h-[84%] w-full select-none"
        role="img"
        aria-label={
          isAr
            ? 'خريطة العراق مع تحديد موقع بغداد الكرادة القادم قريباً'
            : 'Map of Iraq highlighting the upcoming Baghdad Al-Karrada agency location'
        }
      >
        <defs>
          <radialGradient id="baghdadGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#0EA5E9" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="iraqFill" x1="80" y1="30" x2="340" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0F2547" stopOpacity="0.92" />
            <stop offset="1" stopColor="#09152B" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Ambient contour arcs */}
        <circle cx="222" cy="186" r="115" fill="none" stroke="rgba(56,189,248,0.09)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="222" cy="186" r="158" fill="none" stroke="rgba(56,189,248,0.05)" strokeWidth="1" />

        {/* Stylized Iraq outline */}
        <path
          d="M174 34 L218 28 L254 54 L274 88 L266 124 L286 158 L314 196 L338 232 L352 276 L334 316 L312 328 L286 306 L252 308 L212 292 L172 268 L128 242 L78 214 L70 186 L104 148 L124 106 L150 74 Z"
          fill="url(#iraqFill)"
          stroke="#38BDF8"
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />

        {/* Stylized Tigris & Euphrates rivers */}
        <path
          d="M196 36 C210 92, 224 134, 222 186 C228 232, 268 272, 326 312"
          fill="none"
          stroke="#22D3EE"
          strokeOpacity="0.32"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M128 118 C154 152, 186 184, 204 206 C230 238, 266 276, 320 310"
          fill="none"
          stroke="#0EA5E9"
          strokeOpacity="0.22"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Connection corridor from Qatar direction (SE) to Baghdad */}
        <motion.path
          d="M366 362 Q308 268 224 188"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.6"
          strokeDasharray="6 6"
          strokeOpacity="0.65"
          initial={{ pathLength: 0.15, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Secondary Iraqi cities */}
        <circle cx="206" cy="84" r="3" fill="#64748B" />
        <text x="216" y="88" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          {isAr ? 'أربيل' : 'Erbil'}
        </text>
        <circle cx="176" cy="96" r="2.6" fill="#64748B" />
        <text x="142" y="99" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          {isAr ? 'الموصل' : 'Mosul'}
        </text>
        <circle cx="322" cy="306" r="3" fill="#64748B" />
        <text
          x={isAr ? 313 : 313}
          y="310"
          textAnchor="end"
          fill="#94A3B8"
          fontSize="10"
          fontFamily={isAr ? 'IBM Plex Sans Arabic, sans-serif' : 'IBM Plex Mono, monospace'}
        >
          {isAr ? 'البصرة' : 'Basra'}
        </text>

        {/* Qatar origin node label */}
        <circle cx="366" cy="362" r="4" fill="#2563EB" stroke="#38BDF8" strokeWidth="1.5" />
        <text
          x="355"
          y="365"
          textAnchor="end"
          fill="#7DD3FC"
          fontSize="10"
          fontFamily={isAr ? 'IBM Plex Sans Arabic, sans-serif' : 'IBM Plex Mono, monospace'}
        >
          {isAr ? 'الدوحة · قطر' : 'DOHA · QATAR'}
        </text>

        {/* Baghdad Glow Halo */}
        <circle cx="222" cy="186" r="46" fill="url(#baghdadGlow)" />

        {/* Animated Ping Rings around Baghdad */}
        <motion.circle
          cx="222"
          cy="186"
          r="10"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.8"
          initial={{ scale: 0.7, opacity: 0.9 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '222px 186px' }}
        />
        <motion.circle
          cx="222"
          cy="186"
          r="10"
          fill="none"
          stroke="#0EA5E9"
          strokeWidth="1.4"
          initial={{ scale: 0.7, opacity: 0.7 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 2.2, delay: 0.7, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '222px 186px' }}
        />

        {/* Baghdad Pin Marker */}
        <g transform="translate(222, 186)">
          <circle r="7" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="2.2" />
          <circle r="2.2" fill="#FFFFFF" />
        </g>

        {/* Callout label for Baghdad — Al-Karrada */}
        <g transform="translate(238, 152)">
          <rect
            x="0"
            y="0"
            width={isAr ? 136 : 148}
            height="42"
            rx="8"
            fill="#0A162B"
            fillOpacity="0.92"
            stroke="#38BDF8"
            strokeOpacity="0.45"
          />
          <text
            x={isAr ? 124 : 12}
            y="18"
            textAnchor={isAr ? 'end' : 'start'}
            fill="#F8FAFC"
            fontSize="11.5"
            fontWeight="600"
            fontFamily={isAr ? 'IBM Plex Sans Arabic, sans-serif' : 'Outfit, sans-serif'}
          >
            {isAr ? 'بغداد — الكرادة' : 'Baghdad, Al-Karrada'}
          </text>
          <text
            x={isAr ? 124 : 12}
            y="33"
            textAnchor={isAr ? 'end' : 'start'}
            fill="#38BDF8"
            fontSize="9.5"
            fontWeight="500"
            fontFamily={isAr ? 'IBM Plex Sans Arabic, sans-serif' : 'IBM Plex Mono, monospace'}
          >
            {isAr ? 'قريباً الافتتاح' : 'COMING SOON'}
          </text>
        </g>
      </svg>

      {/* Bottom caption without street address */}
      <div className="relative z-10 mt-1 flex items-center justify-between text-xs text-slate-400">
        <span>{isAr ? 'المسار الإقليمي: قطر ← بغداد' : 'Regional corridor: Qatar to Baghdad'}</span>
        <span className="text-sky-300">{isAr ? 'قيد التجهيز' : 'In Preparation'}</span>
      </div>
    </div>
  );
};
