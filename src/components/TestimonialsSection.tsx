import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';
import { AnimatedHeading, TypedLabel } from './AnimatedText';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="py-section lg:py-section-lg bg-surface-container border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <TypedLabel
              text="CLIENT STORIES"
              className="font-label text-label-sm text-neon-cyan tracking-widest"
            />
            <AnimatedHeading text="WHAT OUR CLIENTS SAY" className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              WHAT OUR <span className="text-luxury-gold">CLIENTS SAY</span>
            </AnimatedHeading>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={handlePrev}
              className="inline-flex items-center justify-center p-gutter-sm rounded-full bg-surface text-on-surface border border-outline-blue hover:border-neon-cyan transition-colors duration-state-change min-w-[44px] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={handleNext}
              className="inline-flex items-center justify-center p-gutter-sm rounded-full bg-surface text-on-surface border border-outline-blue hover:border-neon-cyan transition-colors duration-state-change min-w-[44px] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            const roleColor =
              item.accent === 'gold' ? 'text-luxury-gold' : 'text-neon-cyan';
            const avatarBorder =
              item.accent === 'gold'
                ? 'border-outline-gold'
                : 'border-outline-blue';

            return (
              <article
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl bg-surface border ${
                  isHighlighted ? 'border-outline-gold' : 'border-outline'
                } transition-colors duration-surface-enter cursor-pointer`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div
                    className="flex items-center gap-gutter-xs text-luxury-gold"
                    aria-label="5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 fill-luxury-gold text-luxury-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.quote}
                  </p>
                </div>

                <div className="flex items-center gap-gutter-md pt-gutter-md border-t border-outline">
                  <ResilientImage
                    src={item.avatar}
                    alt={item.avatarAlt}
                    fallbackTitle={item.name.slice(0, 2)}
                    className={`w-12 h-12 rounded-full object-cover border shrink-0 ${avatarBorder}`}
                  />
                  <div>
                    <div className="font-headline text-title-md text-on-surface">
                      {item.name}
                    </div>
                    <div className={`font-body text-label-sm ${roleColor}`}>
                      {item.role}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
