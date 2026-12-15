import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_IMAGES, NAV_LINKS } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface SiteHeaderProps {
  activeSection: string;
}

export function SiteHeader({ activeSection }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      id="site-header"
      className="sticky top-0 z-50 w-full bg-surface/90 backdrop-blur-md border-b border-outline transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          className="flex items-center gap-gutter-md shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded"
        >
          <div className="w-12 h-12 rounded-md overflow-hidden border border-outline-gold bg-surface-container shrink-0">
            <ResilientImage
              src={BRAND_IMAGES.logo}
              alt="Visual Hubz VH Lens Monogram Logo"
              fallbackTitle="VH"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-on-surface tracking-wider leading-none whitespace-nowrap">
              VISUAL <span className="text-luxury-gold">HUBZ</span>
            </span>
            <span className="font-label text-label-sm text-neon-cyan tracking-widest mt-1 whitespace-nowrap">
              DIGITAL MARKETING AGENCY
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded px-1 py-0.5 ${
                  isActive
                    ? 'text-neon-cyan'
                    : 'text-on-surface-variant hover:text-neon-cyan'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-accent text-on-accent border border-luxury-gold hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
          >
            <span className="font-body text-label-lg">
              GET A FREE CONSULTATION
            </span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-gutter-sm rounded bg-surface-container text-on-surface border border-outline-blue hover:border-neon-cyan transition-colors duration-state-change min-w-[44px] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-surface-container border-t border-outline px-gutter-lg py-gutter-lg"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-gutter-md"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-body text-title-md text-on-surface hover:text-neon-cyan py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded bg-accent text-on-accent border border-luxury-gold hover:opacity-90 transition-opacity duration-state-change"
            >
              <span className="font-body text-label-lg">
                GET A FREE CONSULTATION
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
