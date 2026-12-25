import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_IMAGES, ABOUT_SKILLS, ABOUT_STATS } from '../data/agencyData';
import { Eyebrow, HireBadge } from './DesignBits';
import { ResilientImage } from './ResilientImage';
import { AnimatedHeading, AnimatedSubtitle } from './AnimatedText';

function AnimatedCounter({
  target,
  suffix,
  shouldAnimate,
}: {
  target: number;
  suffix: string;
  shouldAnimate: boolean;
}) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!shouldAnimate) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    setValue(0);
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, target]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const statsRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={statsRef}
      id="about"
      className="py-section lg:py-section-lg bg-surface border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center gap-gutter-md text-center">
          <Eyebrow center>About Visual Hubz</Eyebrow>
          <AnimatedHeading
            text="We Turn Ideas Into Digital Impact"
            align="center"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance max-w-2xl"
          >
            We Turn Ideas Into{' '}
            <span className="text-luxury-gold">Digital Impact</span>
          </AnimatedHeading>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-center">
          {/* Images */}
          <div className="grid grid-cols-[3fr_1fr] gap-gutter-md">
            <div className="rounded-2xl overflow-hidden border border-outline-blue h-56 md:h-64">
              <ResilientImage
                src={ABOUT_IMAGES[0]}
                alt="Visual Hubz team collaborating on a laptop"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative flex flex-col items-center justify-between py-gutter-sm">
              <div className="w-full aspect-[2/1] rounded-t-full border border-outline-blue" aria-hidden="true" />
              <div className="w-full aspect-[2/1] rounded-t-full border border-outline-gold" aria-hidden="true" />
              <HireBadge />
            </div>
            <div className="col-span-2 rounded-2xl overflow-hidden border border-outline-blue h-56 md:h-64">
              <ResilientImage
                src={ABOUT_IMAGES[1]}
                alt="Visual Hubz strategists presenting campaign results"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Copy + skills */}
          <div className="flex flex-col gap-gutter-lg">
            <AnimatedSubtitle
              text="At Visual Hubz, we combine creativity, strategy, and technology to help businesses stand out in a competitive digital landscape. From branding and creative content to digital marketing and website development, we provide solutions that build visibility, strengthen brands, and generate measurable growth."
              className="font-body text-body-lg text-on-surface-variant"
            />

            <div className="flex flex-col gap-gutter-lg">
              {ABOUT_SKILLS.map((skill) => (
                <div key={skill.id} className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between font-body text-label-lg text-on-surface">
                    <span>{skill.label}</span>
                    <span className="tabular-nums text-luxury-gold">
                      {skill.value}%
                    </span>
                  </div>
                  <div
                    className="relative h-1.5 rounded-full bg-surface-container-high"
                    role="progressbar"
                    aria-label={skill.label}
                    aria-valuenow={skill.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-electric-blue transition-[width] duration-1000 ease-out"
                      style={{ width: hasAnimated ? `${skill.value}%` : '0%' }}
                    />
                    <span
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-surface border-4 border-luxury-gold transition-[left] duration-1000 ease-out"
                      style={{ left: hasAnimated ? `${skill.value}%` : '0%' }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="self-start inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary border border-electric-blue hover:bg-electric-blue transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span className="font-body text-label-lg">Work With Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-y-gutter-xl pt-gutter-xl"
        >
          {ABOUT_STATS.map((stat, i) => (
            <div
              key={stat.id}
              className={`flex items-center gap-gutter-lg ${i > 0 ? 'lg:pl-gutter-xl' : ''}`}
            >
              {i > 0 && (
                <span className="hidden lg:flex relative h-16 w-px bg-outline-blue shrink-0" aria-hidden="true">
                  <span className="absolute top-1/2 -translate-y-1/2 -left-2 flex -space-x-1.5">
                    <span className="w-3 h-3 rounded-full bg-luxury-gold" />
                    <span className="w-3 h-3 rounded-full bg-electric-blue" />
                  </span>
                </span>
              )}
              <div className="flex flex-col">
                <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    shouldAnimate={hasAnimated}
                  />
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
