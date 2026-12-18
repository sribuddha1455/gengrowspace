import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, NAV_LINKS } from '../data/agencyData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#fffbf2]/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand lockup */}
        <a
          href="#"
          className="flex items-center gap-3 shrink-0 rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <SafeImage
            src={ASSETS.logo}
            alt="GenGrow Space logo"
            fallbackLabel="GG"
            className="w-12 h-12 rounded-full object-cover border border-accent/60 bg-[#fffbf2] shrink-0"
          />
          <span className="font-logo inline-flex flex-col items-center leading-none whitespace-nowrap shrink-0">
            <span className="text-[22px] font-extrabold tracking-[-0.02em] leading-[1.05] text-primary">
              Gengrow
            </span>
            <span className="text-[9.5px] font-medium tracking-[0.38em] uppercase text-on-surface mt-0.5 pl-[0.38em]">
              Space
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-primary hover:border-outline-variant'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#enquiry-section"
            className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="sm:hidden">Let&apos;s Talk</span>
            <span className="hidden sm:inline">Start a Conversation</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-variant bg-surface px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className={`py-2.5 px-3 rounded-sm text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-surface-container-low text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
