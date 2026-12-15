import { useState } from 'react';
import {
  ArrowRight,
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
import { Eyebrow } from './DesignBits';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceFormValue: string) => void;
}

function ServiceIcon({
  iconName,
  accent,
  active = false,
}: {
  iconName: ServiceItem['iconName'];
  accent: ServiceItem['accent'];
  active?: boolean;
}) {
  const colorClass = active
    ? 'text-on-accent'
    : accent === 'cyan'
      ? 'text-neon-cyan'
      : 'text-luxury-gold';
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
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section id="services" className="bg-surface-container border-b border-outline">
      <div className="h-8 bg-hatch border-b border-outline" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-gutter-lg py-section lg:py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-2xl">
            <Eyebrow>Our Services</Eyebrow>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Boost Your Brand With Our{' '}
              <span className="text-luxury-gold">Expertise</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="self-start md:self-auto inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-on-surface text-on-accent hover:bg-luxury-gold transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
          >
            <span className="font-body text-label-lg">Get A Free Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch"
          onMouseLeave={() => setActiveIndex(1)}
        >
          {SERVICES.map((service, index) => {
            const isActive = index === activeIndex;
            const flipped = index % 2 === 1;

            const image = (
              <div className="overflow-hidden rounded-xl">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
            );

            const body = (
              <div
                className={`flex-1 flex flex-col gap-gutter-sm p-gutter-md rounded-xl border transition-colors duration-surface-enter ${
                  isActive ? 'border-on-accent/20' : 'border-outline-blue'
                }`}
              >
                <div
                  className={`flex items-center gap-gutter-sm pb-gutter-sm border-b ${
                    isActive ? 'border-on-accent/20' : 'border-outline'
                  }`}
                >
                  <ServiceIcon iconName={service.iconName} accent={service.accent} active={isActive} />
                  <h3
                    className={`font-headline text-title-md ${
                      isActive ? 'text-on-accent' : 'text-on-surface'
                    }`}
                  >
                    {service.title}
                  </h3>
                </div>
                <p
                  className={`font-body text-body-md line-clamp-3 ${
                    isActive ? 'text-on-accent/80' : 'text-on-surface-variant'
                  }`}
                >
                  {service.description}
                </p>
                <span
                  className={`mt-auto inline-flex items-center gap-gutter-xs font-body text-label-lg ${
                    isActive ? 'text-on-accent' : 'text-luxury-gold'
                  }`}
                >
                  Enquire now
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            );

            return (
              <article
                key={service.id}
                onClick={() => onSelectService(service.formOptionValue)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectService(service.formOptionValue);
                  }
                }}
                aria-label={`Inquire about ${service.title}`}
                className={`group h-full flex flex-col gap-gutter-sm p-gutter-sm rounded-2xl border cursor-pointer transition-colors duration-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                  isActive
                    ? 'bg-luxury-gold border-luxury-gold'
                    : 'bg-surface-container-high border-outline'
                }`}
              >
                {flipped ? (
                  <>
                    {body}
                    {image}
                  </>
                ) : (
                  <>
                    {image}
                    {body}
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>
      <div className="h-8 bg-hatch border-t border-outline" aria-hidden="true" />
    </section>
  );
}
