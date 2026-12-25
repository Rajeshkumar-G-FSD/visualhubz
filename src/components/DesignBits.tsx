import { useId } from 'react';
import { ArrowRight } from 'lucide-react';
import { TypedLabel } from './AnimatedText';

/**
 * Two-dot eyebrow label used above section headings. A string (or an array
 * of strings to cycle through) is typed out with the TextType animation.
 */
export function Eyebrow({
  children,
  center = false,
}: {
  children: string | string[];
  center?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-gutter-sm ${center ? 'justify-center' : ''}`}
    >
      <span className="flex items-center -space-x-1.5" aria-hidden="true">
        <span className="w-4 h-4 rounded-full bg-luxury-gold" />
        <span className="w-4 h-4 rounded-full bg-electric-blue ring-2 ring-surface" />
      </span>
      <TypedLabel
        text={children}
        className="font-body text-title-md text-on-surface-variant"
      />
    </div>
  );
}

/** Visual Hubz VH camera-lens logo mark. */
export function BrandMark({ className = 'h-11' }: { className?: string }) {
  return (
    <img
      src="/images/visualhubz_logo_mark.jpeg"
      alt="Visual Hubz logo"
      width={810}
      height={600}
      className={`${className} w-auto rounded-md shrink-0`}
    />
  );
}

/** Circular rotating "HIRE US" badge with an arrow in the centre. */
export function HireBadge({ className = '' }: { className?: string }) {
  const text = 'HIRE US • HIRE US • ';
  const pathId = `hire-circle-${useId().replace(/:/g, '')}`;
  return (
    <a
      href="#contact"
      aria-label="Hire us — go to contact form"
      className={`group relative inline-flex w-24 h-24 items-center justify-center rounded-full bg-surface-container-high border-4 border-surface shadow-[0_0_0_2px_var(--color-outline-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
          />
        </defs>
        <text className="fill-on-surface font-label" fontSize="11" fontWeight="600">
          <textPath href={`#${pathId}`} textLength="222" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="relative w-9 h-9 rounded-full bg-luxury-gold text-on-accent flex items-center justify-center group-hover:-rotate-45 transition-transform duration-state-change">
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </span>
    </a>
  );
}

/** Decorative dot cluster. */
export function DotCluster({ className = '' }: { className?: string }) {
  const dots = [
    [0, 8], [10, 2], [20, 10], [30, 4], [40, 12], [50, 2], [60, 8], [70, 0],
    [6, 18], [16, 22], [28, 18], [42, 24], [56, 20], [68, 14],
  ];
  return (
    <svg
      viewBox="0 0 80 30"
      className={`pointer-events-none text-outline-blue ${className}`}
      aria-hidden="true"
    >
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x + 4} cy={y + 3} r="2.2" fill="currentColor" />
      ))}
    </svg>
  );
}
