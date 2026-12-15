import {
  Camera,
  Film,
  Mail,
  Megaphone,
  Monitor,
  Palette,
  Search,
  Share2,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceFormValue: string) => void;
}

function ServiceIcon({
  iconName,
  accent,
}: {
  iconName: ServiceItem['iconName'];
  accent: ServiceItem['accent'];
}) {
  const colorClass = accent === 'cyan' ? 'text-neon-cyan' : 'text-luxury-gold';
  const className = `w-5 h-5 shrink-0 ${colorClass}`;

  switch (iconName) {
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'film':
      return <Film className={className} aria-hidden="true" />;
    case 'camera':
      return <Camera className={className} aria-hidden="true" />;
    case 'share2':
      return <Share2 className={className} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'mail':
      return <Mail className={className} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-section lg:py-section-lg bg-surface border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm text-luxury-gold tracking-widest">
              WHAT WE DO BEST
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              OUR COMPLETE{' '}
              <span className="text-electric-blue">DIGITAL MARKETING</span>{' '}
              SERVICES
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Eight specialized creative and performance disciplines engineered to
            elevate your brand and convert attention into revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => {
            const hoverBorderClass =
              service.accent === 'cyan'
                ? 'hover:border-electric-blue'
                : 'hover:border-luxury-gold';

            return (
              <article
                key={service.id}
                onClick={() => onSelectService(service.formOptionValue)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectService(service.formOptionValue);
                  }
                }}
                aria-label={`Inquire about ${service.title}`}
                className={`group h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-surface-container border border-outline ${hoverBorderClass} transition-colors duration-surface-enter cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="overflow-hidden rounded-md border border-outline">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                  </div>

                  <header className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <ServiceIcon
                        iconName={service.iconName}
                        accent={service.accent}
                      />
                      <h3 className="font-headline text-title-lg text-on-surface">
                        {service.title}
                      </h3>
                    </div>
                    <span className="font-label text-label-sm text-luxury-gold shrink-0 tabular-nums">
                      {service.number}
                    </span>
                  </header>

                  <p className="font-body text-body-md text-on-surface-variant">
                    {service.description}
                  </p>
                </div>

                <ul className="pt-gutter-sm border-t border-outline grid grid-cols-2 gap-x-gutter-sm gap-y-gutter-xs font-body text-label-sm text-on-surface-variant">
                  {service.deliverables.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
