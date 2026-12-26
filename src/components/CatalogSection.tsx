import React from 'react';
import { ArrowRightLeft, Info, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/seedCatalog';
import { getCopy } from '../data/copy';
import { ProductCard } from './ProductCard';
import type { Currency, Language, Product, ProductCategory, SortOption } from '../types';

interface CatalogSectionProps {
  lang: Language;
  currency: Currency;
  onChangeCurrency: (c: Currency) => void;
  selectedCategory: ProductCategory | 'all';
  onSelectCategory: (cat: ProductCategory | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  products: Product[];
  loading: boolean;
  compareIds: string[];
  compareWarning: string | null;
  onToggleCompare: (p: Product) => void;
  onOpenCompare: () => void;
  onClearCompare: () => void;
  onViewDetails: (p: Product) => void;
  onRequestPrice: (p: Product) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  lang,
  currency,
  onChangeCurrency,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  products,
  loading,
  compareIds,
  compareWarning,
  onToggleCompare,
  onOpenCompare,
  onClearCompare,
  onViewDetails,
  onRequestPrice,
}) => {
  const t = getCopy(lang);
  const isAr = lang === 'ar';

  return (
    <section
      id="catalog"
      className="border-b border-slate-800/70 bg-[#05070C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Currency Switcher */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
              {t.catalog.kicker}
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
            >
              {t.catalog.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              {t.catalog.subtitle}
            </p>
          </div>

          {/* Segmented Currency Switch */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-medium text-slate-400">{t.catalog.currencyLabel}</span>
            <div
              role="group"
              aria-label={t.catalog.currencyLabel}
              className="inline-flex rounded-lg border border-slate-800 bg-[#0A1120] p-1"
            >
              <button
                type="button"
                onClick={() => onChangeCurrency('IQD')}
                aria-pressed={currency === 'IQD'}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 font-mono-tech text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  currency === 'IQD'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                IQD
              </button>
              <button
                type="button"
                onClick={() => onChangeCurrency('QAR')}
                aria-pressed={currency === 'QAR'}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 font-mono-tech text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  currency === 'QAR'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                QAR
              </button>
            </div>
          </div>
        </div>

        {/* Indicative Pricing Notice */}
        <div className="mt-7 flex items-start gap-3 rounded-xl border border-sky-500/20 bg-sky-500/[0.06] px-4 py-3.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
          <span>{t.catalog.disclaimer}</span>
        </div>

        {/* Search + Sort Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              aria-label={t.catalog.searchPlaceholder}
              className="w-full rounded-lg border border-slate-800 bg-[#0A1120] py-2.5 ps-10 pe-9 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="cursor-pointer absolute top-1/2 end-2.5 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono-tech text-xs text-slate-400">
              {products.length} {t.catalog.resultsCount}
            </span>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <label htmlFor="catalog-sort" className="sr-only">
                {t.catalog.sortLabel}
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="cursor-pointer rounded-lg border border-slate-800 bg-[#0A1120] px-3 py-2 text-xs font-medium text-slate-200 focus:border-sky-500 focus:outline-none"
              >
                <option value="default">{t.catalog.sortDefault}</option>
                <option value="price_asc">{t.catalog.sortPriceAsc}</option>
                <option value="price_desc">{t.catalog.sortPriceDesc}</option>
                <option value="newest">{t.catalog.sortNewest}</option>
                <option value="best_sellers">{t.catalog.sortBest}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs (Interactive Functional Buttons) */}
        <div
          role="tablist"
          aria-label={isAr ? 'فئات المنتجات' : 'Product categories'}
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  active
                    ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                    : 'border-slate-800 bg-[#0A1120] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {isAr ? cat.labelAr : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Compare Warning Toast */}
        {compareWarning && (
          <p className="mt-4 text-xs font-medium text-amber-300" role="status">
            {compareWarning}
          </p>
        )}

        {/* Active Compare Tray */}
        {compareIds.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-sky-500/35 bg-[#0A1629] px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-slate-200">
              <ArrowRightLeft className="h-4 w-4 text-sky-400" />
              <span>
                {t.catalog.compareBar}:{' '}
                <strong className="font-mono-tech text-sky-300">{compareIds.length} / 3</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearCompare}
                className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white"
              >
                {t.catalog.clearCompare}
              </button>
              <button
                type="button"
                onClick={onOpenCompare}
                className="cursor-pointer rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap shrink-0"
              >
                {t.catalog.openCompare}
              </button>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[420px] animate-pulse rounded-xl border border-slate-800 bg-[#0A1120]"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-800 bg-[#0A1120] p-12 text-center">
            <h3 className="font-display text-lg font-semibold text-white">
              {t.catalog.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-400">{t.catalog.emptyDesc}</p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
                onSortChange('default');
              }}
              className="mt-5 cursor-pointer rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                currency={currency}
                isCompared={compareIds.includes(product.id)}
                onToggleCompare={onToggleCompare}
                onViewDetails={onViewDetails}
                onRequestPrice={onRequestPrice}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
