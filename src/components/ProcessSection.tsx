import { INDUSTRIES, PROCESS_STEPS, WHY_CHOOSE_ITEMS } from '../data/agencyData';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-16 flex flex-col gap-12">
        {/* Why Choose GenGrow Space */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs font-medium tracking-wider text-primary">
              Why Choose GenGrow Space
            </span>
            <h2
              className="font-headline text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.015em] text-on-surface font-normal"
              style={{ textWrap: 'balance' }}
            >
              We Think Beyond Marketing. We Think About Growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <article
                key={item.title}
                className="rounded-sm bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-1.5"
              >
                <h3 className="font-headline text-xl leading-snug font-normal text-on-surface">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Our Process */}
        <div className="pt-8 border-t border-outline-variant flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs font-medium tracking-wider text-primary">
              Our Process
            </span>
            <h2
              className="font-headline text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.01em] text-on-surface font-normal"
              style={{ textWrap: 'balance' }}
            >
              From First Conversation to Final Execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-sm bg-surface-container-lowest border border-outline-variant p-5 flex flex-col gap-2"
              >
                <span className="font-label text-xs font-medium tracking-wider text-primary tabular-nums">
                  {item.step} · {item.phase}
                </span>
                <h3 className="font-headline text-xl leading-snug font-normal text-on-surface">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Industries We Work With */}
        <div className="pt-8 border-t border-outline-variant flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-headline text-2xl font-normal text-on-surface">
              Industries We Work With
            </h3>
            <span className="text-[13px] text-on-surface-variant">
              Tailored solutions across 9 high-growth sectors
            </span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 text-[14px] text-on-surface">
            {INDUSTRIES.map((industry) => (
              <li
                key={industry}
                className="py-1.5 border-b border-outline-variant/60 font-medium"
              >
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
