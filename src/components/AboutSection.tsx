import { CORE_VALUES } from '../data/agencyData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Introduction & Who We Are */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-xs font-medium tracking-wider text-primary">
              Introduction · About Us
            </span>
            <h2
              className="font-headline text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.015em] text-on-surface font-normal"
              style={{ textWrap: 'balance' }}
            >
              More Than an Agency. Your Growth Partner.
            </h2>
            <p className="text-lg leading-7 text-on-surface font-medium">
              We Are GenGrow Space. We Build Brands With Purpose.
            </p>
            <p className="text-[15px] leading-6 text-on-surface-variant max-w-prose">
              At GenGrow Space, we believe every business has the potential to become
              something bigger. We combine creative thinking, strategic planning, and
              digital expertise to help businesses stand out, connect with their audience,
              and grow with confidence.
            </p>
            <p className="text-[15px] leading-6 text-on-surface-variant max-w-prose">
              We don&apos;t believe in one-size-fits-all solutions. Every business has a
              different story, audience, and ambition. Whether you&apos;re launching a new
              business or taking an established brand to the next level, we&apos;re here
              to make your next move count.
            </p>
          </div>

          {/* Right Column: Mission, Vision, Philosophy & Values */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <article className="rounded-sm bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-2">
              <span className="font-label text-xs font-medium tracking-wider text-primary">
                Our Mission
              </span>
              <p className="text-[15px] leading-6 text-on-surface-variant">
                To empower businesses with creative ideas, strategic marketing, and digital
                solutions that create meaningful brand growth.
              </p>
            </article>

            <article className="rounded-sm bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-2">
              <span className="font-label text-xs font-medium tracking-wider text-primary">
                Our Vision
              </span>
              <p className="text-[15px] leading-6 text-on-surface-variant">
                To become a trusted growth partner for businesses by making professional
                branding, creativity, and digital opportunities accessible to brands of
                every size.
              </p>
            </article>

            <article className="sm:col-span-2 rounded-sm bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-label text-xs font-medium tracking-wider text-primary">
                  Our Philosophy
                </span>
                <span className="text-base font-semibold text-on-surface">
                  Think Creatively. Plan Strategically. Grow Consistently.
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2.5 pt-4 border-t border-outline-variant">
                {CORE_VALUES.map((value) => (
                  <li
                    key={value}
                    className="text-[13px] leading-5 text-on-surface-variant"
                  >
                    {value}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
