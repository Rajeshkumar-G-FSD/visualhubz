import { ArrowRight, Asterisk, Hand, MousePointer2, Sparkle } from 'lucide-react';
import { HERO_COLLAGE } from '../data/agencyData';
import { DotCluster, Eyebrow, HireBadge } from './DesignBits';
import Galaxy from './Galaxy';
import { NetworkCanvas } from './NetworkCanvas';
import { ResilientImage } from './ResilientImage';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import { AnimatedHeading, AnimatedSubtitle } from './AnimatedText';

const [tallImg, teamImg, portraitImg, meetingImg] = HERO_COLLAGE;

const HERO_CARDS = [
  {
    title: 'Strategy That Delivers',
    tag: 'Brand Strategy',
    image: portraitImg,
    alt: 'Visual Hubz account director',
    position: 'object-[center_25%]',
    stat: '+240%',
    statLabel: 'Organic reach',
  },
  {
    title: 'Creative Team at Work',
    tag: 'Content Studio',
    image: teamImg,
    alt: 'Visual Hubz creative team working on campaigns',
    position: 'object-center',
    stat: '100+',
    statLabel: 'Projects',
  },
  {
    title: 'Campaigns That Convert',
    tag: 'Performance Ads',
    image: tallImg,
    alt: 'Visual Hubz creative lead',
    position: 'object-[center_35%]',
    stat: '4.8x',
    statLabel: 'Avg. ROAS',
  },
  {
    title: 'Clients Who Celebrate',
    tag: 'Client Success',
    image: meetingImg,
    alt: 'Client celebrating results with the Visual Hubz team',
    position: 'object-center',
    stat: '95%',
    statLabel: 'Satisfaction',
  },
];

const MARQUEE_ITEMS = [
  'Social Media Marketing',
  'Graphic Design',
  'Video Editing & Reels',
  'Search Engine Optimization',
  'Website Design',
  'Google & Meta Ads',
  'Product Photography',
  'Content Marketing',
];

function ServicesMarquee() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="bg-primary border-y border-electric-blue overflow-hidden"
      aria-label="Our services"
    >
      <div className="flex w-max animate-marquee py-gutter-lg">
        {row.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="flex items-center shrink-0"
            aria-hidden={i >= MARQUEE_ITEMS.length}
          >
            <span className="font-headline text-title-lg md:text-headline-md text-on-primary whitespace-nowrap px-gutter-xl">
              {item}
            </span>
            <Asterisk
              className="w-8 h-8 text-luxury-gold shrink-0"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <>
      <section
        id="home"
        className="relative py-section lg:py-section-lg bg-surface overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Galaxy
            density={1}
            glowIntensity={0.3}
            flareIntensity={1}
            starSpeed={0.5}
            mouseRepulsion
            clickWarp
            starColors={[]}
            hueShift={140}
            saturation={0}
            starSize={1}
            twinkleIntensity={0.3}
            speed={1}
            rotationSpeed={0.1}
            layers={4}
            direction="forward"
            repulsionStrength={2}
            mouseInteraction
            intro
            lightMode={false}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/80 via-surface/30 to-transparent" />
          <NetworkCanvas />
        </div>

        <DotCluster className="hidden md:block absolute top-4 left-1/2 w-32 -translate-x-1/2" />
        <DotCluster className="hidden md:block absolute bottom-6 left-[24%] w-32" />

        <div className="relative max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-2 gap-section items-center">
          <div className="flex flex-col gap-gutter-lg">
            <Eyebrow>
              {[
                'Capture. Create. Inspire.',
                'Digital Marketing Agency',
                'Shoot. Edit. Go Viral.',
              ]}
            </Eyebrow>

            <AnimatedHeading
              as="h1"
              text="We Create Digital Experiences That Drive Results"
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
            >
              We Create <span className="text-electric-blue">Digital Experiences</span>{' '}
              That <span className="text-luxury-gold">Drive Results</span>
            </AnimatedHeading>

            <AnimatedSubtitle
              text="We are a full-service digital marketing agency helping businesses build powerful brands, attract the right audience, and grow faster in the digital world."
              className="font-body text-body-lg text-on-surface-variant max-w-xl"
            />

            <div className="flex flex-wrap items-center gap-gutter-xl pt-gutter-sm">
              <a
                href="#contact"
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary border border-electric-blue hover:bg-electric-blue transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
              >
                <span className="font-body text-label-lg">Let&apos;s Grow Your Brand</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="font-body text-label-lg text-on-surface underline underline-offset-4 decoration-luxury-gold hover:text-luxury-gold transition-colors duration-state-change whitespace-nowrap"
              >
                View All Services
              </a>
            </div>

          </div>

          {/* Scroll-stacked photo cards */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="h-[420px] sm:h-[480px] rounded-[2rem] [mask-image:linear-gradient(to_bottom,black_82%,transparent)]">
              <ScrollStack
                stackPosition={20}
                itemStackDistance={16}
                itemDistance={40}
                itemScale={0.04}
                baseScale={0.86}
                dimAmount={0.3}
                holdDistance={60}
              >
                {HERO_CARDS.map((card) => (
                  <ScrollStackItem
                    key={card.title}
                    itemClassName="h-[300px] sm:h-[340px] rounded-[2rem] overflow-hidden border-2 border-outline-blue bg-surface-container shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]"
                  >
                    <ResilientImage
                      src={card.image}
                      alt={card.alt}
                      className={`w-full h-full object-cover ${card.position}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-gutter-lg flex items-end justify-between gap-gutter-md">
                      <div>
                        <span className="inline-block rounded-full bg-surface/70 backdrop-blur-md border border-on-surface/15 px-gutter-sm py-0.5 font-body text-label-sm text-luxury-gold">
                          {card.tag}
                        </span>
                        <p className="mt-gutter-xs font-headline text-title-lg text-on-surface">
                          {card.title}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-headline text-headline-md text-luxury-gold tabular-nums">
                          {card.stat}
                        </p>
                        <p className="font-body text-label-sm text-on-surface-variant">
                          {card.statLabel}
                        </p>
                      </div>
                    </div>
                  </ScrollStackItem>
                ))}
              </ScrollStack>
            </div>

            <HireBadge className="absolute -left-3 top-2 sm:top-auto sm:-left-8 sm:bottom-16 z-20 scale-75 sm:scale-100" />

            <Sparkle
              className="absolute -right-2 sm:-right-5 top-2 w-10 h-10 sm:w-12 sm:h-12 text-luxury-gold fill-luxury-gold animate-float-slow z-20 pointer-events-none"
              aria-hidden="true"
            />
            <Sparkle
              className="absolute right-6 sm:right-4 top-14 w-5 h-5 text-neon-cyan fill-neon-cyan z-20 pointer-events-none"
              aria-hidden="true"
            />

            <p className="mt-gutter-sm flex items-center justify-center gap-gutter-xs font-body text-label-sm text-on-surface-variant">
              <MousePointer2 className="w-3.5 h-3.5 hidden md:inline" aria-hidden="true" />
              <Hand className="w-3.5 h-3.5 md:hidden" aria-hidden="true" />
              <span className="hidden md:inline">Scroll over the cards to explore</span>
              <span className="md:hidden">Swipe up on the cards to explore</span>
            </p>
          </div>
        </div>
      </section>

      <ServicesMarquee />
    </>
  );
}
