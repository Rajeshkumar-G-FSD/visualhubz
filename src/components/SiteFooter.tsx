import { ArrowUp } from 'lucide-react';
import { BRAND_IMAGES, NAV_LINKS } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

const SERVICE_FOOTER_LINKS = [
  'Graphic Design',
  'Video Editing',
  'Product Photography',
  'Social Media Marketing',
  'Website Development',
  'SEO & Digital Advertising',
];

export function SiteFooter({ showBackToTop }: { showBackToTop: boolean }) {
  return (
    <>
      <footer className="bg-surface border-t border-outline pt-section pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="w-14 h-14 rounded-lg overflow-hidden border border-outline-gold shrink-0">
                  <ResilientImage
                    src={BRAND_IMAGES.logo}
                    alt="Visual Hubz Logo"
                    fallbackTitle="VH"
                    className="w-full h-full object-cover"
                  />
                </div>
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
                hello@visualhubz.com
              </p>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                +91 98765 43210
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                Mumbai &amp; Bengaluru, India
              </p>
            </div>
          </div>

          <div className="pt-gutter-lg border-t border-outline flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
            <p className="font-body text-body-md text-on-surface-variant">
              © 2026 Visual Hubz. All Rights Reserved.
            </p>
            <p className="font-label text-label-sm text-luxury-gold tracking-widest">
              CAPTURE. CREATE. INSPIRE.
            </p>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <a
          href="#home"
          id="back-to-top"
          aria-label="Back to top"
          className="fixed bottom-gutter-lg right-gutter-lg z-40 inline-flex items-center justify-center p-gutter-md rounded-full bg-surface-container-high text-luxury-gold border border-outline-gold hover:border-luxury-gold transition-colors duration-state-change min-w-[44px] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </a>
      )}
    </>
  );
}
