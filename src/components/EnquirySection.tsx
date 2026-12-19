import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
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
          <div className="lg:col-span-8 h-full rounded-md bg-surface-container-lowest border border-outline-variant p-6 md:p-7 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-6">
            {/* Founder / Magician Bio */}
            <div className="flex flex-col gap-4">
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
            <div className="pt-6 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-outline-variant flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="font-label text-xs font-medium tracking-wider text-on-surface-variant">
                  Direct Channels
                </span>

                <div className="flex flex-col gap-4">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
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
                    href={CONTACT_INFO.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                  >
                    <span className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                      <Instagram className="w-4 h-4 text-primary" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-xs text-on-surface-variant">
                        Instagram
                      </span>
                      <span className="text-[14px] font-medium text-on-surface truncate">
                        {CONTACT_INFO.instagramHandle}
                      </span>
                    </div>
                  </a>

                  <div className="flex flex-nowrap items-center justify-between gap-2">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm min-w-0"
                    >
                      <span className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-xs text-on-surface-variant">
                          Phone / WhatsApp
                        </span>
                        <span className="text-[13.5px] font-medium text-on-surface tabular-nums whitespace-nowrap">
                          {CONTACT_INFO.phoneDisplay}
                        </span>
                      </div>
                    </a>

                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat on WhatsApp with GenGrow Space"
                      className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#1b6e43] hover:bg-[#145533] text-white px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b6e43]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7.01c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                      </svg>
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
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
