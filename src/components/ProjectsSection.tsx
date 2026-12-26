import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpLeft, ArrowUpRight, CheckCircle2, Cpu, Mail, X } from 'lucide-react';
import {
  getUiCopy,
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
} from '../data/portfolioData';
import { filterPortfolioProjects } from '../utils/portfolio';
import type { Language, PortfolioProject, ProjectCategory } from '../types';

interface ProjectsSectionProps {
  lang: Language;
  onInquireProject: (project: PortfolioProject) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  onInquireProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const t = getUiCopy(lang);
  const isAr = lang === 'ar';

  const visibleProjects = filterPortfolioProjects(PORTFOLIO_PROJECTS, activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 bg-[#070D19] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-sky-400">
              {t.projects.kicker}
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {t.projects.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              {t.projects.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive category tabs */}
        <div
          role="tablist"
          aria-label={isAr ? 'تصنيفات الأعمال' : 'Project categories'}
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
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

        {visibleProjects.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-800 bg-[#0A1120] p-12 text-center text-sm text-slate-400">
            {t.projects.empty}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, idx) => {
              const title = isAr ? project.titleAr : project.titleEn;
              const summary = isAr ? project.summaryAr : project.summaryEn;
              const catLabel = isAr ? project.categoryLabelAr : project.categoryLabelEn;
              const spanClass =
                activeCategory === 'all' && project.featured ? 'lg:col-span-2' : '';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A1120] transition-transform duration-200 hover:-translate-y-0.5 hover:border-sky-500/45 ${spanClass}`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#060B14] ${
                      spanClass
                        ? 'aspect-[16/9] lg:aspect-auto lg:h-[290px]'
                        : 'aspect-[4/3] lg:aspect-auto lg:h-[290px]'
                    }`}
                  >
                    {!failedImages[project.id] ? (
                      <img
                        src={project.image}
                        alt={title}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F1B33] to-[#060B14] text-sky-400">
                        <Cpu className="h-10 w-10 opacity-75" />
                        <span className="text-xs text-slate-300">{title}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-semibold text-sky-400">{catLabel}</span>
                      <span className="font-mono-tech text-slate-500">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                      {title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {summary}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                        <span className="text-xs text-slate-500">
                          {project.tags.join(' · ')}
                        </span>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                        >
                          <span>{t.projects.viewPreview}</span>
                          {isAr ? (
                            <ArrowUpLeft className="h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Project Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? selectedProject.titleAr : selectedProject.titleEn}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0A1120] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-semibold text-sky-400">
                  {isAr ? selectedProject.categoryLabelAr : selectedProject.categoryLabelEn} ·{' '}
                  <span className="font-mono-tech text-slate-400">{selectedProject.year}</span>
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                  {isAr ? selectedProject.titleAr : selectedProject.titleEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={isAr ? 'إغلاق المعاينة' : 'Close preview'}
                className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#060B14] md:col-span-6">
                <img
                  src={selectedProject.image}
                  alt={isAr ? selectedProject.titleAr : selectedProject.titleEn}
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col md:col-span-6">
                <p className="text-xs text-slate-400">
                  {isAr ? selectedProject.clientAr : selectedProject.clientEn}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {isAr ? selectedProject.detailsAr : selectedProject.detailsEn}
                </p>

                <h4 className="mt-5 text-sm font-semibold text-white">
                  {t.projects.highlightsTitle}
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs text-slate-300">
                  {(isAr ? selectedProject.highlightsAr : selectedProject.highlightsEn).map(
                    (point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span>{point}</span>
                      </li>
                    )
                  )}
                </ul>

                <p className="mt-5 text-xs text-slate-500">
                  {selectedProject.tags.join(' · ')}
                </p>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = selectedProject;
                      setSelectedProject(null);
                      onInquireProject(chosen);
                    }}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>{t.projects.inquireBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
