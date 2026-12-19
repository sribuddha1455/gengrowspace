import { ASSETS, NAV_LINKS } from '../data/agencyData';
import { SafeImage } from './SafeImage';

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <SafeImage
            src={ASSETS.logo}
            alt="GenGrow Space logo"
            fallbackLabel="GG"
            className="w-11 h-11 rounded-full object-cover border border-outline-variant bg-surface-container-lowest shrink-0"
          />
          <div className="flex flex-col gap-0.5">
            <span className="font-headline text-xl text-on-surface">
              GenGrow Space — Grow Beyond Limits.
            </span>
            <span className="font-label text-xs text-on-surface-variant">
              Your Brand Has Potential. Let&apos;s Unlock It. · Hyderabad | Telangana |
              Across India
            </span>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-[13px] font-medium text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
