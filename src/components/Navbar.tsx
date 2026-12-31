import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../config/cafeConfig';
import { CafeMark } from './CafeMark';

const NAV_LINKS = [
  { label: 'Home', href: '#home', isActive: true },
  { label: 'Menu', href: '#menu', isActive: false },
  { label: 'Why Us', href: '#why-us', isActive: false },
  { label: 'Location', href: '#location', isActive: false },
  { label: 'Contact', href: '#contact', isActive: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-sand/95 backdrop-blur-sm border-b border-hairline/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Left: Cup mark + Brand wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2 text-espresso-dark hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
        >
          <CafeMark className="w-7 h-7 text-caramel-dark" />
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight">
            {CAFE_CONFIG.name}
          </span>
        </a>

        {/* Right: Single-line navigation matching reference positioning */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[15px] font-medium text-ink"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                item.isActive
                  ? 'border-espresso-dark text-espresso-dark font-semibold'
                  : 'border-transparent hover:border-caramel text-ink hover:text-espresso-dark'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-espresso/25 text-espresso-dark hover:bg-cream/60 transition-colors shrink-0"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-cream border-t border-hairline px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-hairline/70">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-ink hover:text-caramel transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-caramel text-white text-sm font-semibold hover:bg-caramel-hover transition-colors"
              >
                WhatsApp Us
              </a>
              <a
                href={CAFE_CONFIG.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-espresso-hover transition-colors tabular-nums"
              >
                Call {CAFE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
