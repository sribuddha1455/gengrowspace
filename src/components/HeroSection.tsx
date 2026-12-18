import { TrendingUp } from 'lucide-react';
import { ASSETS } from '../data/agencyData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section className="bg-surface max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-6">
          <p className="font-mono text-xs font-medium tracking-wider text-secondary">
            Personal Branding · Digital Marketing · Creative Production · Web · Growth
          </p>

          <h1
            className="font-headline text-[clamp(2.5rem,5vw,4rem)] leading-[1.06] tracking-[-0.02em] text-on-surface font-normal"
            style={{ textWrap: 'balance' }}
          >
            Your Vision. Our Creativity. Your Growth.
          </h1>

          <div className="flex flex-col gap-3 max-w-prose">
            <p className="text-lg leading-7 text-on-surface-variant">
              We help businesses build powerful brands, create meaningful digital experiences,
              and grow through strategic marketing and creative solutions.
            </p>
            <p className="text-[15px] leading-6 text-on-surface-variant">
              From building your brand identity to managing your digital presence, we bring
              strategy, creativity, and execution together under one roof.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#enquiry-section"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <TrendingUp className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Let&apos;s Grow Together</span>
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-primary border border-outline-variant px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Explore Our Work</span>
            </a>
          </div>
        </div>

        {/* Right Column (5 cols): Frameless Portrait + Brand Snapshot */}
        <div className="lg:col-span-5 flex flex-col justify-end">
          <div className="flex-1 flex items-end justify-center bg-transparent">
            <SafeImage
              src={ASSETS.heroStudio}
              alt="Ganesh Thota, Founder and Managing Director of GenGrow Space"
              fallbackLabel="GenGrow Space"
              className="w-full max-h-[360px] object-contain object-bottom block"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-sm bg-surface-container-lowest border border-outline-variant p-5">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs font-medium tracking-wider text-on-surface-variant">
                Specialty
              </span>
              <span className="text-lg font-semibold tracking-tight text-on-surface">
                Creative Space
              </span>
            </div>
            <div className="flex flex-col gap-1 border-t sm:border-t-0 sm:border-l border-outline-variant pt-4 sm:pt-0 sm:pl-5">
              <span className="font-mono text-xs font-medium tracking-wider text-on-surface-variant">
                Service Reach
              </span>
              <span className="text-lg font-semibold tracking-tight text-on-surface">
                Hyderabad · India
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
