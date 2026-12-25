import { useRef, useState } from 'react';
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
import { AnimatedHeading, AnimatedSubtitle } from './AnimatedText';
import CardSwap, { Card, type CardSwapHandle } from './CardSwap';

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
  const [activeIndex, setActiveIndex] = useState(0);
  const swapRef = useRef<CardSwapHandle>(null);

  return (
    <section id="services" className="bg-surface-container border-b border-outline overflow-hidden">
      <div className="h-8 bg-hatch border-b border-outline" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-gutter-lg py-section lg:py-section-lg grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-x-gutter-xl gap-y-gutter-lg">
        {/* Intro copy (row 1). On phones: intro → cards → list. */}
        <div className="flex flex-col gap-gutter-lg lg:self-end">
          <Eyebrow>Our Services</Eyebrow>
          <AnimatedHeading
            text="Boost Your Brand With Our Expertise"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
          >
            Boost Your Brand With Our{' '}
            <span className="text-luxury-gold">Expertise</span>
          </AnimatedHeading>
          <AnimatedSubtitle
            text="Eight specialist services under one roof. Tap a service or swipe the cards to explore."
            className="font-body text-body-lg text-on-surface-variant"
          />
        </div>

        {/* Service list + CTA (row 3 on phones, under the intro on desktop) */}
        <div className="flex flex-col gap-gutter-lg lg:self-start">
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm" aria-label="Our services">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(index);
                      swapRef.current?.show(index);
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-xl border text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                      isActive
                        ? 'bg-luxury-gold border-luxury-gold'
                        : 'bg-surface-container-high border-outline hover:border-outline-blue'
                    }`}
                  >
                    <span
                      className={`font-label text-label-sm ${isActive ? 'text-on-accent/70' : 'text-on-surface-variant'}`}
                    >
                      {service.number}
                    </span>
                    <ServiceIcon iconName={service.iconName} accent={service.accent} active={isActive} />
                    <span
                      className={`font-headline text-label-lg truncate ${isActive ? 'text-on-accent' : 'text-on-surface'}`}
                    >
                      {service.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => onSelectService(SERVICES[activeIndex].formOptionValue)}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-on-surface text-on-accent hover:bg-luxury-gold transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span className="font-body text-label-lg">Get A Free Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-body text-label-sm text-on-surface-variant">
              Drag or swipe the front card
            </span>
          </div>
        </div>

        {/* Animated card stack */}
        <div className="row-start-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 self-center h-[300px] sm:h-[440px] lg:h-[560px]">
          <CardSwap
            ref={swapRef}
            width={460}
            height={340}
            cardDistance={60}
            verticalDistance={70}
            depth={90}
            skewAmount={6}
            visibleCards={4}
            cardRadius={18}
            delay={4000}
            speed={1}
            bounce={0.35}
            parallax={0.5}
            hoverSpread={0.12}
            dim={0.5}
            autoplay
            pauseOnHover
            draggable
            onChange={setActiveIndex}
            onCardClick={(index) => {
              // Clicking the front card opens the enquiry form for it;
              // clicking a card behind brings it forward (handled by CardSwap).
              if (index === activeIndex) onSelectService(SERVICES[index].formOptionValue);
            }}
          >
            {SERVICES.map((service) => (
              <Card
                key={service.id}
                style={{
                  background:
                    'linear-gradient(180deg, var(--color-surface-container-high) 0%, var(--color-surface-container) 100%)',
                  color: 'var(--color-on-surface)',
                }}
              >
                <div className="flex h-full flex-col">
                  <div className="relative h-[58%] overflow-hidden">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover pointer-events-none select-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-surface/80 backdrop-blur px-3 py-1 font-label text-label-sm text-luxury-gold">
                      {service.number}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 px-5 pb-4 pt-1">
                    <div className="flex items-center gap-2">
                      <ServiceIcon iconName={service.iconName} accent={service.accent} />
                      <h3 className="font-headline text-title-md text-on-surface truncate">
                        {service.title}
                      </h3>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant line-clamp-2">
                      {service.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 font-body text-label-lg text-luxury-gold">
                      Enquire now
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
      <div className="h-8 bg-hatch border-t border-outline" aria-hidden="true" />
    </section>
  );
}
