import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  CASE_STUDIES,
  CaseStudy,
  PORTFOLIO_FILTERS,
  PortfolioCategory,
} from '../data/agencyData';
import { SafeImage } from './SafeImage';

function PortfolioArtwork({
  study,
  interactive = false,
}: {
  study: CaseStudy;
  interactive?: boolean;
}) {
  const hoverZoom = interactive
    ? 'transition-transform duration-300 group-hover:scale-[1.03]'
    : '';

  return (
    <div className="aspect-video flex items-center justify-center p-6 overflow-hidden">
      <SafeImage
        src={study.image}
        alt={study.imageAlt}
        fallbackLabel={study.title}
        className={`max-h-full max-w-full object-contain ${hoverZoom}`}
      />
    </div>
  );
}

export function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const visibleStudies = CASE_STUDIES.filter(
    (study) => activeFilter === 'all' || study.categories.includes(activeFilter)
  );

  useEffect(() => {
    if (!selectedCaseStudy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCaseStudy(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedCaseStudy]);

  return (
    <section id="work" className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-xs font-medium tracking-wider text-primary">
            Our Work · Portfolio
          </span>
          <h2
            className="font-headline text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.015em] text-on-surface font-normal"
            style={{ textWrap: 'balance' }}
          >
            Ideas Into Impact. Creativity Into Experience.
          </h2>
          <p className="text-[15px] leading-6 text-on-surface-variant">
            Explore selected projects showcasing our approach to branding, digital
            marketing, creative production, and business growth.
          </p>
        </div>

        <span className="font-label text-xs text-on-surface-variant tabular-nums shrink-0">
          Showing {visibleStudies.length} of {CASE_STUDIES.length} projects
        </span>
      </div>

      {/* Interactive Category Filters */}
      <div
        id="portfolio-filters"
        role="group"
        aria-label="Portfolio categories"
        className="flex flex-wrap items-center gap-2 mb-8"
      >
        {PORTFOLIO_FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isActive
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant hover:bg-surface-container-low hover:text-primary'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Project Case Studies Grid */}
      {visibleStudies.length === 0 ? (
        <div className="rounded-md bg-surface-container-low border border-outline-variant p-8 text-center">
          <p className="text-[15px] text-on-surface-variant mb-4">
            No case studies match this filter yet.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className="rounded-full bg-primary text-on-primary px-5 py-2 text-sm font-semibold hover:bg-primary-container transition-colors"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {visibleStudies.map((study) => (
            <article
              key={study.id}
              className="group h-full flex flex-col justify-between gap-6 rounded-md bg-surface-container-lowest border border-outline-variant p-6 transition-colors duration-150 hover:border-primary/50"
            >
              <div className="flex flex-col gap-4">
                <PortfolioArtwork study={study} interactive />

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-label font-medium tracking-wider text-primary">
                    {study.sector}
                  </span>
                  <span className="font-label text-secondary font-medium">
                    {study.badgeLabel}
                  </span>
                </div>

                <h3 className="font-headline text-3xl leading-tight text-on-surface font-normal">
                  {study.title}
                </h3>

                <p className="text-[15px] leading-6 text-on-surface-variant">
                  <strong className="font-semibold text-on-surface">Challenge:</strong>{' '}
                  {study.challenge}{' '}
                  <strong className="font-semibold text-on-surface">
                    Strategy &amp; Execution:
                  </strong>{' '}
                  {study.strategy}
                </p>
              </div>

              <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
                <span className="font-label text-xs text-on-surface-variant">
                  {study.deliverables.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(study)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-xs"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Case Study Detail Modal */}
      {selectedCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-on-surface/55 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCaseStudy(null);
          }}
        >
          <div className="animate-panel-enter w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-md bg-surface-container-lowest border border-outline-variant p-6 md:p-8 flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium tracking-wider text-primary">
                  {selectedCaseStudy.sector} · {selectedCaseStudy.badgeLabel}
                </span>
                <h3
                  id="case-study-modal-title"
                  className="font-headline text-3xl md:text-4xl text-on-surface font-normal"
                >
                  {selectedCaseStudy.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close case study details"
                onClick={() => setSelectedCaseStudy(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <PortfolioArtwork study={selectedCaseStudy} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <h4 className="font-label text-xs font-medium tracking-wider text-primary">
                  The Challenge
                </h4>
                <p className="text-[15px] leading-6 text-on-surface-variant">
                  {selectedCaseStudy.challenge}
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-label text-xs font-medium tracking-wider text-primary">
                  Our Approach
                </h4>
                <p className="text-[15px] leading-6 text-on-surface-variant">
                  {selectedCaseStudy.strategy}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant">
              <h4 className="font-label text-xs font-medium tracking-wider text-primary">
                Execution Highlights
              </h4>
              <ul className="flex flex-col gap-2">
                {selectedCaseStudy.executionHighlights.map((point) => (
                  <li
                    key={point}
                    className="text-[15px] leading-6 text-on-surface-variant pl-4 relative before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-secondary-container before:absolute before:left-0 before:top-2.5"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm bg-surface-container-low p-5 flex flex-col gap-1.5">
              <span className="font-label text-xs font-medium tracking-wider text-on-surface-variant">
                Outcome &amp; Deliverables
              </span>
              <p className="text-[15px] leading-6 text-on-surface">
                {selectedCaseStudy.outcomeSummary}
              </p>
              <p className="font-label text-xs text-primary pt-1">
                {selectedCaseStudy.deliverables.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedCaseStudy(null)}
                className="rounded-full border border-outline-variant bg-surface-container-lowest px-5 py-2.5 text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCaseStudy(null);
                  document
                    .getElementById('enquiry-section')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 text-sm font-semibold hover:bg-primary-container transition-colors"
              >
                <span>Start a Similar Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
