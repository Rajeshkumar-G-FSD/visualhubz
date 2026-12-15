import { ArrowRight, Asterisk, Sparkle } from 'lucide-react';
import { HERO_COLLAGE } from '../data/agencyData';
import { DotCluster, Eyebrow, HireBadge } from './DesignBits';
import Galaxy from './Galaxy';
import { NetworkCanvas } from './NetworkCanvas';
import { ResilientImage } from './ResilientImage';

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
  const [tall, team, portrait, meeting] = HERO_COLLAGE;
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
            <Eyebrow>Capture. Create. Inspire.</Eyebrow>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              We Create <span className="text-electric-blue">Digital Experiences</span>{' '}
              That <span className="text-luxury-gold">Drive Results</span>
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-xl text-pretty">
              We are a full-service digital marketing agency helping businesses
              build powerful brands, attract the right audience, and grow
              faster in the digital world.
            </p>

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

          {/* Image collage */}
          <div className="relative mx-auto w-full max-w-[520px] aspect-[520/500]">
            <div className="absolute left-0 top-[16%] w-[44%] h-[57%] rounded-3xl overflow-hidden border-2 border-outline-blue">
              <ResilientImage
                src={team}
                alt="Visual Hubz strategists reviewing a campaign together"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute right-[4%] top-0 w-[50%] h-[31%] overflow-hidden border-2 border-outline-blue rounded-t-[2.5rem] rounded-br-[2.5rem] rounded-bl-lg">
              <ResilientImage
                src={tall}
                alt="Creative lead smiling in the studio"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute right-0 top-[34%] w-[54%] h-[31%] rounded-2xl overflow-hidden border-2 border-outline-blue">
              <ResilientImage
                src={portrait}
                alt="Account director portrait"
                className="w-full h-full object-cover object-[center_25%]"
              />
            </div>
            <div className="absolute right-[4%] bottom-0 w-[50%] h-[31%] overflow-hidden border-2 border-outline-blue rounded-b-[2.5rem] rounded-tl-[2.5rem] rounded-tr-lg">
              <ResilientImage
                src={meeting}
                alt="Team planning a social media launch"
                className="w-full h-full object-cover"
              />
            </div>

            <HireBadge className="absolute left-[-4%] top-[58%]" />

            <Sparkle
              className="absolute right-[-3%] bottom-[14%] w-12 h-12 text-luxury-gold fill-luxury-gold animate-float-slow"
              aria-hidden="true"
            />
            <Sparkle
              className="absolute right-[9%] bottom-[24%] w-6 h-6 text-neon-cyan fill-neon-cyan"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      <ServicesMarquee />
    </>
  );
}
