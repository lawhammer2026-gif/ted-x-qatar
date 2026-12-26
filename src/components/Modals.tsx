import React, { useEffect } from 'react';
import { X, Mail, CheckCircle2, Cpu } from 'lucide-react';
import { getCopy } from '../data/copy';
import { formatCurrency, getProductPriceForCurrency } from '../utils/catalog';
import type { Currency, Language, Product } from '../types';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  wide?: boolean;
}

const ModalShell: React.FC<ModalShellProps> = ({ open, onClose, title, children, wide }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0A1120] p-6 sm:p-8 shadow-2xl ${
          wide ? 'max-w-5xl' : 'max-w-3xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
};

interface ProductDetailModalProps {
  product: Product | null;
  lang: Language;
  currency: Currency;
  onClose: () => void;
  onInquire: (p: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  currency,
  onClose,
  onInquire,
}) => {
  const t = getCopy(lang);
  const isAr = lang === 'ar';

  if (!product) return null;

  const displayName = isAr ? product.nameAr : product.name;
  const desc = isAr ? product.descriptionAr : product.description;
  const specs = isAr ? product.specsAr : product.specs;
  const iqdPrice = getProductPriceForCurrency(product, 'IQD');
  const qarPrice = getProductPriceForCurrency(product, 'QAR');
  const primaryPrice = currency === 'IQD' ? iqdPrice : qarPrice;
  const secondaryPrice = currency === 'IQD' ? qarPrice : iqdPrice;
  const secondaryCode: Currency = currency === 'IQD' ? 'QAR' : 'IQD';

  return (
    <ModalShell open={Boolean(product)} onClose={onClose} title={displayName}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#060B14]">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={displayName}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center text-sky-400">
                <Cpu className="h-12 w-12" />
              </div>
            )}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            {product.brand} · {product.model} · {t.catalog.availability[product.availability]}
          </p>
        </div>

        <div className="flex flex-col md:col-span-7">
          <div className="rounded-xl border border-slate-800 bg-[#060B14] p-4">
            {product.contactForPrice || primaryPrice.original === 0 ? (
              <p className="text-lg font-semibold text-sky-300">{t.catalog.contactForPrice}</p>
            ) : (
              <>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono-tech text-2xl font-semibold text-white">
                    {formatCurrency(primaryPrice.effective, currency)}
                  </span>
                  {product.discountPercent > 0 && (
                    <span className="font-mono-tech text-sm text-slate-500 line-through">
                      {formatCurrency(primaryPrice.original, currency)}
                    </span>
                  )}
                </div>
                {secondaryPrice.original > 0 && (
                  <p className="mt-1 font-mono-tech text-xs text-slate-400">
                    {formatCurrency(secondaryPrice.effective, secondaryCode)}
                  </p>
                )}
              </>
            )}
            {product.isReferencePrice && (
              <p className="mt-2 text-xs text-slate-500">{t.catalog.disclaimer}</p>
            )}
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-semibold text-white">{t.modal.descriptionTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{desc}</p>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-semibold text-white">{t.modal.specsTitle}</h3>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {specs.map((spec, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(product);
              }}
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{t.modal.inquiryCta}</span>
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

interface CompareModalProps {
  open: boolean;
  products: Product[];
  lang: Language;
  currency: Currency;
  onClose: () => void;
  onRemove: (id: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  open,
  products,
  lang,
  currency,
  onClose,
  onRemove,
}) => {
  const t = getCopy(lang);
  const isAr = lang === 'ar';

  return (
    <ModalShell open={open} onClose={onClose} title={t.modal.compareTitle} wide>
      {products.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">{t.modal.compareEmpty}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="py-3 pe-4 text-start text-xs font-semibold text-slate-400 w-36">
                  {isAr ? 'البند' : 'Attribute'}
                </th>
                {products.map((p) => (
                  <th key={p.id} className="py-3 px-4 text-start align-top">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-white">
                        {isAr ? p.nameAr : p.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        className="cursor-pointer text-xs text-slate-500 hover:text-rose-400"
                      >
                        ×
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-xs text-slate-300">
              <tr>
                <td className="py-3 pe-4 font-medium text-slate-400">{isAr ? 'العلامة التجارية' : 'Brand'}</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-sky-300 font-semibold">{p.brand}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pe-4 font-medium text-slate-400">{isAr ? 'الموديل' : 'Model'}</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3 px-4">{p.model}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pe-4 font-medium text-slate-400">{isAr ? `السعر (${currency})` : `Price (${currency})`}</td>
                {products.map((p) => {
                  const pr = getProductPriceForCurrency(p, currency);
                  return (
                    <td key={p.id} className="py-3 px-4 font-mono-tech font-semibold text-white">
                      {p.contactForPrice || pr.original === 0
                        ? t.catalog.contactForPrice
                        : formatCurrency(pr.effective, currency)}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="py-3 pe-4 font-medium text-slate-400">{isAr ? 'التوفر' : 'Availability'}</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3 px-4">{t.catalog.availability[p.availability]}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pe-4 font-medium text-slate-400 align-top">
                  {t.modal.specsTitle}
                </td>
                {products.map((p) => (
                  <td key={p.id} className="py-3 px-4 align-top">
                    <ul className="space-y-1">
                      {(isAr ? p.specsAr : p.specs).map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </ModalShell>
  );
};

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  lang: Language;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ doc, lang, onClose }) => {
  const t = getCopy(lang);
  const isAr = lang === 'ar';
  if (!doc) return null;

  const title = doc === 'privacy' ? t.modal.privacyTitle : t.modal.termsTitle;

  return (
    <ModalShell open={Boolean(doc)} onClose={onClose} title={title}>
      <div className="space-y-4 text-sm leading-relaxed text-slate-300">
        {doc === 'privacy' ? (
          isAr ? (
            <>
              <p>
                تحترم TED X QATAR خصوصية زوارها وعملائها. تُستخدم البيانات المرسلة عبر نماذج
                التواصل وطلبات الأسعار فقط للرد على استفسارك التجاري أو طلب الشراكة.
              </p>
              <p>
                لا نقوم ببيع أو مشاركة عناوين البريد الإلكتروني أو بيانات العملاء مع أي أطراف
                ثالثة. يمكنك طلب تحديث أو حذف استفسارك عبر مراسلة البريد الرسمي:
                muhammdkhalil90@gmail.com.
              </p>
            </>
          ) : (
            <>
              <p>
                TED X QATAR respects the privacy of visitors and commercial partners. Information
                submitted through our contact, product inquiry, and partnership forms is used solely
                to respond to your request.
              </p>
              <p>
                We do not sell or distribute customer contact information to third parties. To
                request deletion or modification of an inquiry record, contact
                muhammdkhalil90@gmail.com.
              </p>
            </>
          )
        ) : isAr ? (
          <>
            <p>
              تُعد الأسعار المعروضة بالدينار العراقي (IQD) والريال القطري (QAR) أسعاراً مرجعية
              إرشادية قابلة للتغيير وفق توفر السوق وأسعار الصرف، ولا تشكل عرضاً ملزماً قبل التأكيد
              المكتوب من الوكيل الحصري.
            </p>
            <p>
              فرع بغداد — الكرادة قيد الإعداد حالياً؛ سيتم الإعلان عن موعد الافتتاح الرسمي والعنوان
              النهائي حصراً عبر هذا الموقع الرسمي.
            </p>
          </>
        ) : (
          <>
            <p>
              Displayed prices in Iraqi Dinar (IQD) and Qatari Riyal (QAR) are indicative market
              reference figures subject to verification and change. Official quotations are issued
              exclusively upon confirmation by our representative.
            </p>
            <p>
              The upcoming TED X QATAR agency in Baghdad, Al-Karrada is currently in preparation.
              No operational opening date or street address is finalized until officially published
              on this website.
            </p>
          </>
        )}
      </div>
    </ModalShell>
  );
};
