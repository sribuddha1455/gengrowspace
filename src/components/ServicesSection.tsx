import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/agencyData';

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeService = SERVICES[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % SERVICES.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + SERVICES.length) % SERVICES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = SERVICES.length - 1;
    else return;

    e.preventDefault();
    setActiveIndex(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section id="services" className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-xs font-medium tracking-wider text-primary">
            What We Do · Complete Solutions
          </span>
          <h2
            className="font-headline text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.015em] text-on-surface font-normal"
            style={{ textWrap: 'balance' }}
          >
            Everything Your Brand Needs to Grow.
          </h2>
          <p className="text-[15px] leading-6 text-on-surface-variant">
            Integrated creative, branding, production, and digital growth solutions under
            one roof. Select a service to inspect deliverables.
          </p>
        </div>
      </div>

      {/* Horizontal Accessible Tabs */}
      <div className="flex flex-col gap-6">
        <div
          role="tablist"
          aria-label="GenGrow Space services"
          className="flex flex-wrap items-center gap-2"
        >
          {SERVICES.map((svc, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={svc.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${svc.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${svc.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSelected
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant hover:bg-surface-container-low hover:text-primary'
                }`}
              >
                {svc.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Service Tab Panel */}
        <div
          key={activeService.id}
          role="tabpanel"
          id={`panel-${activeService.id}`}
          aria-labelledby={`tab-${activeService.id}`}
          tabIndex={0}
          className="animate-panel-enter rounded-md bg-surface-container-lowest border border-outline-variant p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-xs font-medium tracking-wider text-primary">
              {activeService.fullTitle}
            </span>
            <h3
              className="font-headline text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.01em] text-on-surface font-normal"
              style={{ textWrap: 'balance' }}
            >
              {activeService.headline}
            </h3>
            <p className="text-[15px] leading-6 text-on-surface-variant max-w-prose">
              {activeService.description}
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                  `Project Enquiry — ${activeService.enquiryLabel}`
                )}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-xs"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeService.deliverables.map((item) => (
              <div
                key={item}
                className="rounded-sm bg-surface-container-low px-4 py-3.5 text-[15px] leading-5 text-on-surface font-medium"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
