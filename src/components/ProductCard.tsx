import React, { useState } from 'react';
import { ArrowRightLeft, Cpu, Eye, Mail } from 'lucide-react';
import { getCopy } from '../data/copy';
import { formatCurrency, getProductPriceForCurrency } from '../utils/catalog';
import type { Currency, Language, Product } from '../types';

interface ProductCardProps {
  product: Product;
  lang: Language;
  currency: Currency;
  isCompared: boolean;
  onToggleCompare: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  onRequestPrice: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  currency,
  isCompared,
  onToggleCompare,
  onViewDetails,
  onRequestPrice,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const t = getCopy(lang);
  const isAr = lang === 'ar';

  const displayName = isAr ? product.nameAr : product.name;
  const displaySpecs = (isAr ? product.specsAr : product.specs).slice(0, 3);
  const { original, effective } = getProductPriceForCurrency(product, currency);
  const hasDiscount = !product.contactForPrice && product.discountPercent > 0 && original > 0;

  const availLabel = t.catalog.availability[product.availability];
  const availColor =
    product.availability === 'in_stock'
      ? 'text-emerald-400'
      : product.availability === 'pre_order'
        ? 'text-amber-300'
        : 'text-rose-400';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0A1120] transition-transform duration-200 hover:-translate-y-0.5 hover:border-sky-500/45">
      {/* Uniform 4:3 Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060B14]">
        {!imgFailed && product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={displayName}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F1B33] to-[#060B14] text-sky-400">
            <Cpu className="h-10 w-10 opacity-75" />
            <span className="text-xs font-medium text-slate-300">{product.brand}</span>
          </div>
        )}

        {/* Quiet top-edge discount text only when applicable */}
        {hasDiscount && (
          <span className="absolute top-3 end-3 rounded-md bg-sky-500 px-2 py-0.5 font-mono-tech text-xs font-semibold text-slate-950">
            -{product.discountPercent}%
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata row */}
        <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex min-w-0 items-center gap-1.5 truncate">
            <span className="font-semibold text-sky-400">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.model}</span>
          </div>
          <span className={`shrink-0 font-medium ${availColor}`}>{availLabel}</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">
          {displayName}
        </h3>

        {/* Key Specs */}
        <ul className="mt-3 space-y-1 text-xs leading-relaxed text-slate-400">
          {displaySpecs.map((spec, idx) => (
            <li key={idx} className="truncate">
              {spec}
            </li>
          ))}
        </ul>

        {/* Price Block pinned near bottom for uniform baseline alignment */}
        <div className="mt-auto pt-5">
          <div className="border-t border-slate-800/80 pt-4">
            {product.contactForPrice || original === 0 ? (
              <div className="text-sm font-semibold text-sky-300">
                {t.catalog.contactForPrice}
              </div>
            ) : (
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-mono-tech text-lg font-semibold text-white">
                    {formatCurrency(effective, currency)}
                  </span>
                  {hasDiscount && (
                    <span className="font-mono-tech text-xs text-slate-500 line-through">
                      {formatCurrency(original, currency)}
                    </span>
                  )}
                </div>
                {product.isReferencePrice && (
                  <span className="text-[11px] text-slate-500">
                    {t.catalog.referencePriceNote}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Card Actions */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Eye className="h-3.5 w-3.5 shrink-0" />
              <span>{t.catalog.viewDetails}</span>
            </button>

            <button
              type="button"
              onClick={() => onRequestPrice(product)}
              className="cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500 hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span>{t.catalog.requestPrice}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onToggleCompare(product)}
            className={`mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              isCompared
                ? 'bg-sky-500/20 text-sky-200'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <ArrowRightLeft className="h-3.5 w-3.5 shrink-0" />
            <span>{isCompared ? t.catalog.comparing : t.catalog.compare}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
