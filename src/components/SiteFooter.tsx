import { ArrowUp, ArrowUpRight, Instagram, LockKeyhole } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/agencyData';
import { BrandMark } from './DesignBits';

const SERVICE_FOOTER_LINKS = [
  'Graphic Design',
  'Video Editing',
  'Product Photography',
  'Social Media Marketing',
  'Website Development',
  'SEO & Digital Advertising',
];

export function SiteFooter({
  showBackToTop,
  onAdminClick,
}: {
  showBackToTop: boolean;
  onAdminClick: () => void;
}) {
  return (
    <>
      <footer className="bg-surface border-t border-outline pt-section pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <BrandMark className="h-14" />
                <div>
                  <div className="font-headline text-title-lg text-on-surface">
                    VISUAL <span className="text-luxury-gold">HUBZ</span>
                  </div>
                  <div className="font-label text-label-sm text-neon-cyan">
                    DIGITAL MARKETING AGENCY
                  </div>
                </div>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                &ldquo;Capturing ideas. Creating experiences. Inspiring
                growth.&rdquo;
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-title-md text-on-surface">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-neon-cyan transition-colors duration-state-change"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-title-md text-on-surface">
                Services
              </h3>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
                {SERVICE_FOOTER_LINKS.map((label) => (
                  <li key={label}>
                    <a
                      href="#services"
                      className="hover:text-luxury-gold transition-colors duration-state-change"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-title-md text-on-surface">
                Connect
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-luxury-gold transition-colors duration-state-change">
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                <a href={CONTACT_INFO.phoneHref} className="hover:text-luxury-gold transition-colors duration-state-change">
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                <a href={CONTACT_INFO.mapUrl} target="_blank" rel="noreferrer" title="Open in Google Maps" className="hover:text-luxury-gold transition-colors duration-state-change">
                  {CONTACT_INFO.location}
                </a>
              </p>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-gutter-sm font-body text-body-md text-on-surface-variant hover:text-luxury-gold transition-colors duration-state-change"
              >
                <Instagram className="w-4 h-4 text-luxury-gold" aria-hidden="true" />
                {CONTACT_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="pt-gutter-lg border-t border-outline flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
            <p className="font-body text-body-md text-on-surface-variant">
              © 2026 Visual Hubz. All Rights Reserved.
            </p>
            <div className="flex items-center gap-gutter-md">
              <p className="font-label text-label-sm text-luxury-gold tracking-widest">
                CAPTURE. CREATE. INSPIRE.
              </p>
              <button
                type="button"
                onClick={onAdminClick}
                aria-label="Admin login"
                title="Admin login"
                className="w-9 h-9 grid place-items-center rounded-full border border-outline text-on-surface-variant hover:text-luxury-gold hover:border-outline-gold transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
              >
                <LockKeyhole className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-gutter-lg mb-20 sm:mb-0 flex justify-center">
            <a
              href="https://www.datazync.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 rounded-full border border-outline px-gutter-lg py-gutter-sm font-body text-label-lg text-on-surface-variant overflow-hidden transition-all duration-300 hover:border-outline-gold hover:text-on-surface hover:shadow-[0_0_24px_rgba(255,201,40,0.25)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-luxury-gold/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative">Developed by</span>
              <span className="relative font-semibold bg-gradient-to-r from-neon-cyan via-electric-blue to-luxury-gold bg-[length:200%_auto] bg-left bg-clip-text text-transparent transition-[background-position] duration-500 group-hover:bg-right">
                DataZync
              </span>
              <ArrowUpRight
                className="relative w-4 h-4 text-luxury-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <a
          href="#home"
          id="back-to-top"
          aria-label="Back to top"
          className="fixed bottom-[96px] right-[28px] z-40 inline-flex items-center justify-center p-gutter-md rounded-full bg-surface-container-high text-luxury-gold border border-outline-gold hover:border-luxury-gold transition-colors duration-state-change min-w-[44px] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </a>
      )}
    </>
  );
}
