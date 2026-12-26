import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { getCopy } from '../data/copy';
import type { Language } from '../types';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  activeView: 'home' | 'admin';
  onNavigate: (target: 'home' | 'admin', sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  activeView,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = getCopy(lang);

  const handleLinkClick = (target: 'home' | 'admin', sectionId?: string) => {
    setMenuOpen(false);
    onNavigate(target, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#05070C]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'hero')}
          aria-label="TED X QATAR Home"
          className="cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
        >
          <BrandMark size="md" />
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'catalog')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            {t.nav.products}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'expansion')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            {t.nav.expansion}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'brands')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            {t.nav.brands}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'contact')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            {t.nav.contact}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('admin')}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
              activeView === 'admin' ? 'text-sky-400' : 'text-slate-300 hover:text-sky-400'
            }`}
          >
            {t.nav.admin}
          </button>
        </nav>

        {/* Zone 3: 1 primary action (Language Toggle) + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-sky-500/35 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/20 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span>{t.nav.switchLang}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-200 transition-colors hover:border-sky-500/50 hover:text-white"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="md:hidden border-t border-slate-800 bg-[#070C17] px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'catalog')}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-start text-sm font-medium text-slate-200 hover:bg-slate-800/70"
            >
              {t.nav.products}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'expansion')}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-start text-sm font-medium text-slate-200 hover:bg-slate-800/70"
            >
              {t.nav.expansion}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'brands')}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-start text-sm font-medium text-slate-200 hover:bg-slate-800/70"
            >
              {t.nav.brands}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'contact')}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-start text-sm font-medium text-slate-200 hover:bg-slate-800/70"
            >
              {t.nav.contact}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('admin')}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-start text-sm font-medium text-sky-300 hover:bg-slate-800/70"
            >
              {t.nav.admin}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
