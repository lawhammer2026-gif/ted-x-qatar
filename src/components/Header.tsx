import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { getUiCopy } from '../data/portfolioData';
import type { Language } from '../types';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  onJump: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, onToggleLang, onJump }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = getUiCopy(lang);

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'services', label: t.nav.services },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleClick = (id: string) => {
    setMenuOpen(false);
    onJump(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#05070C]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleClick('hero');
          }}
          aria-label="TED X QATAR"
          className="cursor-pointer whitespace-nowrap shrink-0 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <BrandMark size="md" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleClick(item.id);
              }}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + mobile menu button */}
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

      {menuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="md:hidden border-t border-slate-800 bg-[#070C17] px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.id);
                }}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-start text-sm font-medium text-slate-200 hover:bg-slate-800/70"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
