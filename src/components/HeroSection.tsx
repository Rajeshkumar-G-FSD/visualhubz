import {
  ArrowRight,
  Award,
  BarChart3,
  Camera,
  Headset,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { BRAND_IMAGES } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative py-section lg:py-section-lg bg-surface border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-blue">
            <Camera className="w-4 h-4 text-neon-cyan shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-neon-cyan tracking-widest">
              CAPTURE. CREATE. INSPIRE.
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            WE CREATE{' '}
            <span className="text-electric-blue">DIGITAL EXPERIENCES</span> THAT{' '}
            <span className="text-luxury-gold">DRIVE RESULTS.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            We are a full-service digital marketing agency helping businesses
            build powerful brands, attract the right audience, and grow faster
            in the digital world.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded bg-primary text-on-primary border border-electric-blue hover:bg-electric-blue transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span className="font-body text-label-lg">
                LET&apos;S GROW YOUR BRAND
              </span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded bg-surface-container text-on-surface border border-outline-blue hover:border-neon-cyan transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span className="font-body text-label-lg">
                EXPLORE OUR SERVICES
              </span>
            </a>
          </div>

          <div className="pt-gutter-md border-t border-outline flex flex-wrap items-center gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <ShieldCheck
                className="w-5 h-5 text-luxury-gold shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-label-lg text-on-surface-variant">
                Creative Excellence
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <TrendingUp
                className="w-5 h-5 text-neon-cyan shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-label-lg text-on-surface-variant">
                Result-Driven Strategy
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Headset
                className="w-5 h-5 text-electric-blue shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-label-lg text-on-surface-variant">
                Dedicated Support
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="relative rounded-xl bg-surface-container border border-outline-blue p-gutter-sm">
            <ResilientImage
              src={BRAND_IMAGES.heroDashboard}
              alt="Visual Hubz digital marketing analytics dashboard on laptop and social media showcase on smartphone"
              fallbackTitle="Visual Hubz Growth Analytics Showcase"
              className="w-full h-auto min-h-[280px] rounded-lg object-cover"
            />

            <div className="hidden sm:flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-lg bg-surface-container-high/95 backdrop-blur-md border border-outline-blue absolute -top-gutter-md -left-gutter-md animate-float-slow">
              <BarChart3
                className="w-7 h-7 text-neon-cyan shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-on-surface tabular-nums">
                  +240%
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  ORGANIC REACH
                </span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-lg bg-surface-container-high/95 backdrop-blur-md border border-outline-gold absolute -bottom-gutter-md -right-gutter-md animate-float-slow">
              <Award
                className="w-7 h-7 text-luxury-gold shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-luxury-gold tabular-nums">
                  4.8x ROAS
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  AD PERFORMANCE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
