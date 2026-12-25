import { useEffect, useState } from 'react';
import {
  Instagram,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/agencyData';
import { BrandMark } from './DesignBits';

const SOCIALS = [
  { label: 'Instagram', href: CONTACT_INFO.instagram, Icon: Instagram },
];

function TopBar() {
  return (
    <div className="hidden md:block bg-surface-container border-b border-outline">
      <div className="max-w-7xl mx-auto pl-gutter-lg flex items-stretch justify-between">
        <div className="flex items-center gap-gutter-xl py-gutter-sm font-body text-label-sm text-on-surface-variant">
          <a
            href={CONTACT_INFO.phoneHref}
            className="flex items-center gap-gutter-sm hover:text-luxury-gold transition-colors duration-state-change tabular-nums"
          >
            <Phone className="w-4 h-4 text-luxury-gold" aria-hidden="true" />
            {CONTACT_INFO.phone}
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-gutter-sm hover:text-luxury-gold transition-colors duration-state-change"
          >
            <Mail className="w-4 h-4 text-luxury-gold" aria-hidden="true" />
            {CONTACT_INFO.email}
          </a>
          <a
            href={CONTACT_INFO.mapUrl}
            target="_blank"
            rel="noreferrer"
            title="Open in Google Maps"
            className="hidden lg:flex items-center gap-gutter-sm hover:text-luxury-gold transition-colors duration-state-change"
          >
            <MapPin className="w-4 h-4 text-luxury-gold" aria-hidden="true" />
            {CONTACT_INFO.location}
          </a>
        </div>
        <div className="flex items-center gap-gutter-sm pl-gutter-xl pr-gutter-lg bg-luxury-gold [clip-path:polygon(24px_0,100%_0,100%_100%,0_100%)]">
          <span className="font-body text-label-sm text-on-accent font-semibold">
            Follow us
          </span>
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="w-7 h-7 rounded-full bg-surface text-luxury-gold flex items-center justify-center hover:bg-electric-blue hover:text-on-primary transition-colors duration-state-change"
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

interface SiteHeaderProps {
  activeSection: string;
  onAdminClick?: () => void;
}

export function SiteHeader({ activeSection, onAdminClick }: SiteHeaderProps) {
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
      <TopBar />
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          className="flex items-center gap-gutter-md shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded"
        >
          <BrandMark />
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
                    ? 'text-luxury-gold underline underline-offset-8 decoration-2'
                    : 'text-on-surface-variant hover:text-luxury-gold'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          {onAdminClick && (
            <button
              type="button"
              onClick={onAdminClick}
              className="inline-flex items-center gap-1.5 font-body text-label-lg text-on-surface-variant hover:text-luxury-gold transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded px-1 py-0.5"
            >
              <LockKeyhole className="w-4 h-4" aria-hidden="true" />
              Admin
            </button>
          )}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-accent text-on-accent border border-luxury-gold hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
          >
            <span className="font-body text-label-lg">Get A Quote</span>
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
            {onAdminClick && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onAdminClick();
                }}
                className="inline-flex items-center gap-gutter-sm text-left font-body text-title-md text-on-surface hover:text-neon-cyan py-1"
              >
                <LockKeyhole className="w-5 h-5 text-luxury-gold" aria-hidden="true" />
                Admin Panel
              </button>
            )}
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
