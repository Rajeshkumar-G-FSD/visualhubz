import { useEffect, useRef, useState } from 'react';
import { LineChart, Sparkles } from 'lucide-react';
import { ABOUT_STATS, BRAND_IMAGES } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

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
  const statsRef = useRef<HTMLDivElement | null>(null);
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
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      id="about"
      className="py-section lg:py-section-lg bg-surface-container border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 relative">
          <div className="rounded-xl overflow-hidden border border-outline-blue bg-surface">
            <ResilientImage
              src={BRAND_IMAGES.aboutWorkspace}
              alt="Visual Hubz creative team collaborating inside a modern dark-navy digital studio"
              fallbackTitle="Visual Hubz Creative Studio"
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="mt-gutter-md flex items-center gap-gutter-md p-gutter-md rounded-lg bg-surface border border-outline-gold">
            <ResilientImage
              src={BRAND_IMAGES.logo}
              alt="Visual Hubz Emblem"
              fallbackTitle="VH"
              className="w-12 h-12 rounded object-cover shrink-0"
            />
            <p className="font-body text-body-md text-on-surface-variant">
              <span className="text-luxury-gold font-semibold">
                YOUR VISION. OUR CREATIVITY.
              </span>{' '}
              REAL DIGITAL GROWTH.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-neon-cyan tracking-widest">
              ABOUT VISUAL HUBZ
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              WE TURN IDEAS INTO{' '}
              <span className="text-luxury-gold">DIGITAL IMPACT.</span>
            </h2>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            At Visual Hubz, we combine creativity, strategy, and technology to
            help businesses stand out in a competitive digital landscape. From
            branding and creative content to digital marketing and website
            development, we provide solutions that build visibility, strengthen
            brands, and generate measurable growth.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex items-start gap-gutter-sm p-gutter-md rounded-lg bg-surface border border-outline">
              <Sparkles
                className="w-5 h-5 text-electric-blue shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="font-body text-body-md text-on-surface">
                Full-stack brand identity &amp; performance marketing
              </span>
            </div>
            <div className="flex items-start gap-gutter-sm p-gutter-md rounded-lg bg-surface border border-outline">
              <LineChart
                className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="font-body text-body-md text-on-surface">
                Transparent analytics &amp; ROI-focused execution
              </span>
            </div>
          </div>

          <div
            ref={statsRef}
            className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-sm"
          >
            {ABOUT_STATS.map((stat) => {
              const borderClass =
                stat.accent === 'gold'
                  ? 'border-outline-gold'
                  : 'border-outline-blue';
              const textColorClass =
                stat.accent === 'gold'
                  ? 'text-luxury-gold'
                  : stat.accent === 'cyan'
                    ? 'text-neon-cyan'
                    : 'text-electric-blue';

              return (
                <div
                  key={stat.id}
                  className={`p-gutter-md rounded-lg bg-surface border ${borderClass} text-center`}
                >
                  <div
                    className={`font-headline text-headline-md ${textColorClass} tabular-nums`}
                  >
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      shouldAnimate={hasAnimated}
                    />
                  </div>
                  <div className="font-body text-body-md text-on-surface-variant mt-1">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
