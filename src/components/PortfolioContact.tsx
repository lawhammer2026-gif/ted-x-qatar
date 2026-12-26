import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Send, UserCheck } from 'lucide-react';
import { getUiCopy, PROFILE } from '../data/portfolioData';
import { buildMailtoHref, validateContactDraft } from '../utils/portfolio';
import type { ContactDraft, Language, PortfolioProject } from '../types';

interface PortfolioContactProps {
  lang: Language;
  prefillProject: PortfolioProject | null;
  onClearPrefill: () => void;
}

export const PortfolioContact: React.FC<PortfolioContactProps> = ({
  lang,
  prefillProject,
  onClearPrefill,
}) => {
  const t = getUiCopy(lang);
  const isAr = lang === 'ar';

  const [draft, setDraft] = useState<ContactDraft>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactDraft, string>>>({});
  const [copied, setCopied] = useState(false);
  const [preparedHref, setPreparedHref] = useState<string | null>(null);

  useEffect(() => {
    if (!prefillProject) return;
    const title = isAr ? prefillProject.titleAr : prefillProject.titleEn;
    setDraft((prev) => ({
      ...prev,
      subject: isAr ? `استفسار عن عمل مشابه: ${title}` : `Inquiry: ${title}`,
      message: isAr
        ? `مرحباً، أود الاستفسار عن تفاصيل مشروع مشابه لـ "${title}".`
        : `Hello, I would like to discuss a project similar to "${title}".`,
    }));
    setPreparedHref(null);
  }, [prefillProject, isAr]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactDraft(draft);
    setErrors(result.errors);
    if (!result.valid) return;

    const mailtoHref = buildMailtoHref(PROFILE.email, draft);
    setPreparedHref(mailtoHref);
    onClearPrefill();
    window.location.href = mailtoHref;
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
            className="mt-3 font-display text-balance font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Email & Profile Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0A1120] p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                <UserCheck className="h-6 w-6" />
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold text-white">
                {isAr ? PROFILE.ownerNameAr : PROFILE.ownerNameEn}
              </h3>
              <p className="mt-1 text-sm text-sky-400">
                {isAr ? PROFILE.roleAr : PROFILE.roleEn}
              </p>

              <div className="mt-5 flex items-start gap-2.5 text-sm text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{isAr ? PROFILE.locationAr : PROFILE.locationEn}</span>
              </div>

              <div className="mt-7 border-t border-slate-800 pt-6">
                <p className="text-xs font-medium text-slate-400">{t.contact.emailLabel}</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  dir="ltr"
                  className="mt-1.5 inline-flex items-center gap-2 font-mono-tech text-sm font-medium text-sky-300 hover:text-sky-200 break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  'TED X QATAR — Portfolio Inquiry'
                )}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{t.contact.directBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>{t.contact.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.contact.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Static Mailto Draft Composer (Zero Backend) */}
          <div className="rounded-2xl border border-slate-800 bg-[#0A1120] p-7 sm:p-8 lg:col-span-7">
            {preparedHref ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {t.contact.readyTitle}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                  {t.contact.readyDesc}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={preparedHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t.contact.directBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreparedHref(null)}
                    className="cursor-pointer rounded-lg border border-slate-700 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
                  >
                    {isAr ? 'تعديل الرسالة' : 'Edit Draft'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pf-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="pf-name"
                      type="text"
                      required
                      value={draft.fullName}
                      onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pf-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      {t.contact.emailInputLabel}
                    </label>
                    <input
                      id="pf-email"
                      type="email"
                      dir="ltr"
                      required
                      value={draft.email}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pf-subject"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="pf-subject"
                    type="text"
                    required
                    value={draft.subject}
                    onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pf-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="pf-message"
                    rows={4}
                    required
                    value={draft.message}
                    onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                    placeholder={t.contact.messagePlaceholder}
                    className="mt-1.5 w-full resize-none rounded-lg border border-slate-700 bg-[#060B15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <p className="text-xs text-slate-500">{t.contact.privacyNote}</p>

                <button
                  type="submit"
                  className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>{t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
