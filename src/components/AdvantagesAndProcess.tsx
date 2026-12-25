import {
  Brush,
  Clock,
  Compass,
  DraftingCompass,
  Gauge,
  Gem,
  Handshake,
  LineChart,
  Rocket,
  SlidersHorizontal,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ADVANTAGES, PROCESS_STEPS } from '../data/agencyData';
import { AnimatedHeading, TypedLabel } from './AnimatedText';

function AdvantageIcon({
  iconName,
}: {
  iconName: (typeof ADVANTAGES)[number]['iconName'];
}) {
  switch (iconName) {
    case 'gem':
      return <Gem className="w-6 h-6 text-neon-cyan" aria-hidden="true" />;
    case 'line-chart':
      return (
        <LineChart className="w-6 h-6 text-luxury-gold" aria-hidden="true" />
      );
    case 'users':
      return <Users className="w-6 h-6 text-electric-blue" aria-hidden="true" />;
    case 'sliders':
      return (
        <SlidersHorizontal
          className="w-6 h-6 text-luxury-gold"
          aria-hidden="true"
        />
      );
    case 'clock':
      return <Clock className="w-6 h-6 text-neon-cyan" aria-hidden="true" />;
    case 'handshake':
      return (
        <Handshake className="w-6 h-6 text-luxury-gold" aria-hidden="true" />
      );
  }
}

function ProcessIcon({
  iconName,
}: {
  iconName: (typeof PROCESS_STEPS)[number]['iconName'];
}) {
  switch (iconName) {
    case 'compass':
      return <Compass className="w-5 h-5 text-neon-cyan" aria-hidden="true" />;
    case 'drafting':
      return (
        <DraftingCompass
          className="w-5 h-5 text-luxury-gold"
          aria-hidden="true"
        />
      );
    case 'brush':
      return <Brush className="w-5 h-5 text-neon-cyan" aria-hidden="true" />;
    case 'rocket':
      return <Rocket className="w-5 h-5 text-luxury-gold" aria-hidden="true" />;
    case 'gauge':
      return <Gauge className="w-5 h-5 text-neon-cyan" aria-hidden="true" />;
    case 'trending':
      return (
        <TrendingUp className="w-5 h-5 text-luxury-gold" aria-hidden="true" />
      );
  }
}

export function AdvantagesAndProcess() {
  return (
    <>
      <section className="py-section lg:py-section-lg bg-surface-container border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <TypedLabel
              text="THE AGENCY ADVANTAGE"
              className="font-label text-label-sm text-neon-cyan tracking-widest"
            />
            <AnimatedHeading
              text="WHY BRANDS CHOOSE VISUAL HUBZ"
              align="center"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              WHY BRANDS CHOOSE{' '}
              <span className="text-luxury-gold">VISUAL HUBZ</span>
            </AnimatedHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {ADVANTAGES.map((adv) => {
              const isGold = adv.accent === 'gold';
              return (
                <div
                  key={adv.id}
                  className={`h-full flex flex-col gap-gutter-md p-gutter-xl rounded-lg bg-surface border border-outline ${
                    isGold
                      ? 'hover:border-luxury-gold'
                      : 'hover:border-electric-blue'
                  } transition-colors duration-surface-enter`}
                >
                  <div
                    className={`w-12 h-12 rounded-lg bg-surface-container border ${
                      isGold ? 'border-outline-gold' : 'border-outline-blue'
                    } flex items-center justify-center`}
                  >
                    <AdvantageIcon iconName={adv.iconName} />
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {adv.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {adv.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-section lg:py-section-lg bg-surface border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <TypedLabel
              text="HOW WE WORK"
              className="font-label text-label-sm text-luxury-gold tracking-widest"
            />
            <AnimatedHeading
              text="FROM IDEAS TO IMPACT – OUR PROCESS"
              align="center"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              FROM IDEAS TO IMPACT –{' '}
              <span className="text-electric-blue">OUR PROCESS</span>
            </AnimatedHeading>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-gutter-md items-stretch">
            {PROCESS_STEPS.map((item) => {
              const isGold = item.accent === 'gold';
              return (
                <div
                  key={item.step}
                  className={`flex flex-col items-center text-center gap-gutter-sm p-gutter-lg rounded-lg bg-surface-container border ${
                    isGold ? 'border-outline-gold' : 'border-outline-blue'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full bg-surface border ${
                      isGold ? 'border-luxury-gold' : 'border-neon-cyan'
                    } flex items-center justify-center`}
                  >
                    <ProcessIcon iconName={item.iconName} />
                  </div>
                  <span className="font-label text-label-sm text-luxury-gold">
                    {item.step}
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
