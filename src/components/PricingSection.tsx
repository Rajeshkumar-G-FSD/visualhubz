import { CheckCircle2 } from 'lucide-react';
import { PRICING_TIERS } from '../data/agencyData';
import { AnimatedHeading, AnimatedSubtitle, TypedLabel } from './AnimatedText';

interface PricingSectionProps {
  onSelectPlan: (budgetValue: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="py-section lg:py-section-lg bg-surface border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
          <TypedLabel
            text="TRANSPARENT INVESTMENT"
            className="font-label text-label-sm text-luxury-gold tracking-widest"
          />
          <AnimatedHeading
            text="CHOOSE THE RIGHT GROWTH PLAN"
            align="center"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
          >
            CHOOSE THE RIGHT{' '}
            <span className="text-electric-blue">GROWTH PLAN</span>
          </AnimatedHeading>
          <AnimatedSubtitle
            text="All packages below are starting prices and can be customized around your brand's exact goals."
            className="justify-center font-body text-body-md text-on-surface-variant"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isGold = tier.featured;
            const isBlue = tier.accent === 'blue';

            const cardClass = isGold
              ? 'bg-surface-container-high border-2 border-luxury-gold'
              : isBlue
                ? 'bg-surface-container border border-outline-blue'
                : 'bg-surface-container border border-outline';

            const tierLabelColor = isGold
              ? 'text-luxury-gold'
              : isBlue
                ? 'text-electric-blue'
                : 'text-neon-cyan';

            const checkIconColor = isGold
              ? 'text-luxury-gold'
              : isBlue
                ? 'text-electric-blue'
                : 'text-neon-cyan';

            const buttonClass = isGold
              ? 'bg-accent text-on-accent border border-luxury-gold hover:opacity-90'
              : isBlue
                ? 'bg-primary text-on-primary border border-electric-blue hover:bg-electric-blue'
                : 'bg-surface text-on-surface border border-outline-blue hover:border-neon-cyan';

            return (
              <article
                key={tier.id}
                className={`h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl ${cardClass} relative`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className={`font-label text-label-sm ${tierLabelColor}`}>
                        {tier.tierLabel}
                      </span>
                      {tier.badge && (
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-accent text-on-accent font-label text-label-sm whitespace-nowrap shrink-0">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <div
                      className={`font-headline text-headline-lg tabular-nums ${
                        isGold ? 'text-luxury-gold' : 'text-on-surface'
                      }`}
                    >
                      {tier.price}
                    </div>
                    <span className="font-body text-body-md text-on-surface-variant">
                      {tier.subtitle}
                    </span>
                  </header>

                  <ul
                    className={`pt-gutter-md border-t ${
                      isGold ? 'border-outline-gold' : 'border-outline'
                    } flex flex-col gap-gutter-sm font-body text-body-md ${
                      isGold ? 'text-on-surface' : 'text-on-surface-variant'
                    }`}
                  >
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-gutter-sm">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${checkIconColor}`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier.budgetOptionValue)}
                    className={`w-full inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${buttonClass}`}
                  >
                    <span className="font-body text-label-lg">
                      {tier.ctaLabel}
                    </span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
