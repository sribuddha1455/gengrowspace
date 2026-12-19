import { Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS, CONTACT_INFO } from '../data/agencyData';
import { SafeImage } from './SafeImage';

export function EnquirySection() {
  return (
    <section
      id="enquiry-section"
      className="border-t border-outline-variant bg-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Column 1: Editorial Intro */}
          <div className="lg:col-span-4 flex flex-col justify-center gap-3">
            <span className="font-label text-xs font-medium tracking-wider text-secondary">
              Contact &amp; Project Enquiry
            </span>

            <h2
              className="font-headline text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] tracking-[-0.015em] text-on-surface font-normal"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Build Something Great Together.
            </h2>

            <p className="text-[15px] leading-6 text-on-surface-variant">
              Have an idea, a new business, or a brand that needs a fresh direction? Reach
              out via email or phone and we&apos;ll respond within 24 hours with a tailored
              growth roadmap.
            </p>
          </div>

          {/* Column 2: Combined Founder & Direct Channels Card */}
          <div className="lg:col-span-8 h-full rounded-md bg-surface-container-lowest border border-outline-variant p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Founder / Magician Bio */}
            <div className="md:col-span-7 flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-24 rounded-sm overflow-hidden bg-surface-container-low border border-outline-variant shrink-0">
                  <SafeImage
                    src={ASSETS.founderPortrait}
                    alt="Ganesh Thota, Founder and Managing Director of GenGrow Space"
                    fallbackLabel="Ganesh Thota"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs font-medium tracking-wider text-primary">
                    Direct Strategy Consultation
                  </span>
                  <h3 className="font-headline text-2xl font-normal text-on-surface">
                    Speak With Our Magician
                  </h3>
                  <span className="text-xs font-medium text-on-surface-variant">
                    Ganesh Thota · Founder &amp; Managing Director
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 text-[13.5px] leading-[1.55] text-on-surface-variant">
                <p>
                  Ganesh Thota is the Founder and Managing Director of GenGrow Space, a
                  creative and digital growth company built with a vision to help
                  businesses grow through branding, creativity, technology, and strategic
                  marketing.
                </p>
                <p>
                  Driven by a passion for filmmaking, creative storytelling, digital media,
                  and entrepreneurship, he believes every business has a unique identity
                  and story that deserves to be recognized.
                </p>
                <p>
                  Through GenGrow Space, his vision is to bring multiple creative and
                  digital services together under one roof, helping businesses transform
                  their ideas into strong brands and meaningful digital experiences.
                </p>
              </div>
            </div>

            {/* Direct Channels & Response Metadata */}
            <div className="md:col-span-5 pt-6 md:pt-0 md:pl-8 border-t md:border-t-0 md:border-l border-outline-variant flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="font-label text-xs font-medium tracking-wider text-on-surface-variant">
                  Direct Channels
                </span>

                <div className="flex flex-col gap-4">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-center gap-3.5 text-on-surface hover:text-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                  >
                    <span className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-xs text-on-surface-variant">
                        Email
                      </span>
                      <span className="text-[14px] font-medium text-on-surface truncate">
                        {CONTACT_INFO.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-center gap-3.5 text-on-surface hover:text-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                  >
                    <span className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label text-xs text-on-surface-variant">
                        Phone / WhatsApp
                      </span>
                      <span className="text-[14px] font-medium text-on-surface tabular-nums">
                        {CONTACT_INFO.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label text-xs text-on-surface-variant">
                        Studio Location
                      </span>
                      <span className="text-[14px] font-medium text-on-surface">
                        {CONTACT_INFO.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant flex flex-col gap-0.5">
                <span className="font-label text-xs text-on-surface-variant">
                  Coverage
                </span>
                <span className="text-sm font-semibold text-on-surface">
                  {CONTACT_INFO.coverage}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
