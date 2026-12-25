import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/agencyData';
import { AnimatedHeading, TypedLabel } from './AnimatedText';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    FAQS.find((item) => item.defaultOpen)?.id ?? null,
  );

  return (
    <section className="py-section lg:py-section-lg bg-surface border-b border-outline">
      <div className="max-w-4xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col gap-gutter-sm">
          <TypedLabel
            text="ANSWERS & CLARITY"
            className="font-label text-label-sm text-luxury-gold tracking-widest"
          />
          <AnimatedHeading
            text="FREQUENTLY ASKED QUESTIONS"
            align="center"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
          >
            FREQUENTLY ASKED <span className="text-electric-blue">QUESTIONS</span>
          </AnimatedHeading>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-lg bg-surface-container border transition-colors duration-state-change ${
                  isOpen ? 'border-outline-blue' : 'border-outline'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${faq.id}-panel`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded-lg"
                >
                  <span className="font-title text-title-md text-on-surface">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-luxury-gold shrink-0 transition-transform duration-state-change ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div id={`${faq.id}-panel`} className="px-gutter-lg pb-gutter-lg">
                    <p className="font-body text-body-md text-on-surface-variant">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
