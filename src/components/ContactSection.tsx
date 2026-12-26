import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Send, UserCheck } from 'lucide-react';
import { EXCLUSIVE_AGENT, getCopy } from '../data/copy';
import { submitInquiryToDb } from '../lib/store';
import { validateInquiryInput } from '../utils/catalog';
import type { Currency, InquiryType, Language, Product } from '../types';

interface ContactSectionProps {
  lang: Language;
  currency: Currency;
  selectedInquiryType: InquiryType;
  selectedProduct: Product | null;
  onClearSelectedProduct: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  currency,
  selectedInquiryType,
  selectedProduct,
  onClearSelectedProduct,
}) => {
  const t = getCopy(lang);
  const isAr = lang === 'ar';

  const [type, setType] = useState<InquiryType>(selectedInquiryType);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [prefCurrency, setPrefCurrency] = useState<Currency>(currency);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setType(selectedInquiryType);
  }, [selectedInquiryType]);

  useEffect(() => {
    setPrefCurrency(currency);
  }, [currency]);

  useEffect(() => {
    if (selectedProduct) {
      setType('product');
      const prodTitle = isAr ? selectedProduct.nameAr : selectedProduct.name;
      setMessage(
        isAr
          ? `أرغب في الاستفسار عن أحدث سعر وتوفر المنتج: ${prodTitle} (${selectedProduct.model}).`
          : `I would like to request the latest price and availability for: ${prodTitle} (${selectedProduct.model}).`
      );
      setSubmitted(false);
    }
  }, [selectedProduct, isAr]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const check = validateInquiryInput({ type, fullName, email, company, message });
    setErrors(check.errors);
    if (!check.valid) return;

    setSubmitting(true);
    try {
      await submitInquiryToDb({
        type,
        fullName,
        email,
        company,
        productId: selectedProduct?.id,
        productName: selectedProduct ? selectedProduct.name : undefined,
        currency: prefCurrency,
        message,
      });
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setCompany('');
      setMessage('');
      onClearSelectedProduct();
    } catch {
      setSubmitError(t.contact.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-slate-800/70 bg-gradient-to-b from-[#070D19] to-[#05070C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
            {t.contact.kicker}
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
          >
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Exclusive Representative Profile Card (No invented phone/social/street address) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0A1120] p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                <UserCheck className="h-6 w-6" />
              </div>

              <p className="mt-6 text-xs font-semibold tracking-[0.1em] text-sky-400">
                {isAr ? EXCLUSIVE_AGENT.designationAr : EXCLUSIVE_AGENT.designationEn}
              </p>

              <h3
                dir="rtl"
                className="mt-2 font-display text-2xl font-bold text-white sm:text-[1.75rem]"
              >
                {EXCLUSIVE_AGENT.nameAr}
              </h3>

              <div className="mt-5 flex items-start gap-2.5 text-sm text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{t.contact.agentLocation}</span>
              </div>

              <div className="mt-7 border-t border-slate-800 pt-6">
                <p className="text-xs font-medium text-slate-400">{t.contact.emailLabel}</p>
                <a
                  href={`mailto:${EXCLUSIVE_AGENT.email}`}
                  dir="ltr"
                  className="mt-1.5 inline-flex items-center gap-2 font-mono-tech text-sm font-medium text-sky-300 transition-colors hover:text-sky-200 break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>{EXCLUSIVE_AGENT.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={`mailto:${EXCLUSIVE_AGENT.email}?subject=${encodeURIComponent(
                  'TED X QATAR — Business & Product Inquiry'
                )}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{t.contact.sendEmailBtn}</span>
              </a>
            </div>
          </div>

          {/* Interactive Contact / Product / Partnership Form */}
          <div className="rounded-2xl border border-slate-800 bg-[#0A1120] p-7 sm:p-8 lg:col-span-7">
            {/* Inquiry Type Tabs */}
            <div
              role="tablist"
              aria-label={isAr ? 'نوع الاستفسار' : 'Inquiry type'}
              className="flex flex-wrap gap-2 border-b border-slate-800 pb-5"
            >
              {(['contact', 'product', 'partnership'] as InquiryType[]).map((tabKey) => {
                const active = type === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setType(tabKey);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                        : 'border-slate-800 bg-[#060B15] text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.contact.formTabs[tabKey]}
                  </button>
                );
              })}
            </div>

            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {t.contact.successTitle}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                  {t.contact.successDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 cursor-pointer rounded-lg border border-sky-500/40 bg-sky-500/10 px-5 py-2.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
                >
                  {t.contact.anotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {selectedProduct && type === 'product' && (
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-200">
                    <span className="truncate">
                      {t.contact.productRef}:{' '}
                      <strong>{isAr ? selectedProduct.nameAr : selectedProduct.name}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={onClearSelectedProduct}
                      className="cursor-pointer shrink-0 font-semibold text-sky-300 hover:text-white"
                    >
                      ×
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      {t.contact.fullName}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      {t.contact.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium text-slate-300"
                    >
                      {t.contact.company}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-currency"
                      className="block text-xs font-medium text-slate-300"
                    >
                      {t.contact.preferredCurrency}
                    </label>
                    <select
                      id="contact-currency"
                      value={prefCurrency}
                      onChange={(e) => setPrefCurrency(e.target.value as Currency)}
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    >
                      <option value="IQD">IQD — Iraqi Dinar</option>
                      <option value="QAR">QAR — Qatari Riyal</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="mt-1.5 w-full resize-none rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                {submitError && (
                  <p className="text-xs font-medium text-rose-400" role="alert">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>{submitting ? t.contact.submittingBtn : t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
