import { Children, useEffect, useRef, type ReactNode } from 'react';
import {
  ArrowRight,
  Camera,
  Clapperboard,
  Frame,
  Heart,
  Mic,
  Play,
  Scissors,
  Sparkle,
  Sparkles,
} from 'lucide-react';
import { HERO_COLLAGE } from '../data/agencyData';
import { Eyebrow, HireBadge } from './DesignBits';
import { ResilientImage } from './ResilientImage';
import TiltedCard, { TiltedCardLayer } from './TiltedCard';
import { AnimatedHeading, AnimatedSubtitle } from './AnimatedText';

const PHOTO = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

/* ---------- Banner 1: single tilted photo card ---------- */

const PERFORMANCE_SERVICES = [
  'Google Search & YouTube Ads',
  'Meta (Facebook & Instagram) Ads',
  'Conversion tracking & analytics',
  'Landing-page A/B testing',
  'Weekly ROAS reports',
];

function PerformanceCard({ size }: { size: 'desktop' | 'mobile' }) {
  const desktop = size === 'desktop';
  const width = desktop ? '420px' : 'min(320px, 100%)';
  const height = desktop ? '500px' : '380px';
  const meeting = HERO_COLLAGE[3];

  return (
    <div className={`relative ${desktop ? '' : 'mt-gutter-md mx-auto w-full max-w-[320px] md:hidden'}`}>
      <TiltedCard
        imageSrc={meeting}
        altText="Visual Hubz clients celebrating campaign results"
        captionText="Tap to flip"
        containerWidth={width}
        containerHeight={height}
        imageWidth={width}
        imageHeight={height}
        rotateAmplitude={12}
        scaleOnHover={1.05}
        glare={0.5}
        shadow={0.5}
        radius={28}
        floating
        backContent={
          <div className="absolute inset-0 flex flex-col gap-gutter-md p-gutter-xl bg-gradient-to-b from-surface-container-high to-surface-container border-2 border-outline-blue rounded-[inherit]">
            <span className="font-label text-label-sm tracking-widest text-luxury-gold">
              WHAT WE MANAGE
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              {PERFORMANCE_SERVICES.map((item) => (
                <li key={item} className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface">
                  <Sparkles className="w-4 h-4 mt-1 shrink-0 text-neon-cyan" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={(event) => event.stopPropagation()}
              className="mt-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-luxury-gold px-gutter-lg py-gutter-md font-body text-label-lg text-on-accent"
            >
              Get A Free Audit
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        }
      >
        <div className="absolute inset-0 rounded-[inherit] border-2 border-outline-blue bg-gradient-to-t from-surface/90 via-surface/10 to-transparent" />
        <TiltedCardLayer depth={30}>
          <span className="absolute top-5 left-5 rounded-full bg-surface/80 backdrop-blur px-3 py-1 font-label text-label-sm text-luxury-gold">
            Performance Marketing
          </span>
          <div className="absolute right-5 top-5 flex flex-col items-end rounded-2xl bg-surface/80 backdrop-blur px-4 py-2">
            <span className="font-display text-title-lg text-success">+240%</span>
            <span className="font-label text-label-sm text-on-surface-variant">Avg. ROAS lift</span>
          </div>
          <div className="absolute left-6 right-6 bottom-6">
            <p className="font-headline text-title-lg text-on-surface">Clients Who Celebrate</p>
            <p className="font-body text-body-md text-on-surface-variant">
              Tap the card to see what we manage →
            </p>
          </div>
        </TiltedCardLayer>
      </TiltedCard>
      {desktop && (
        <>
          <div className="absolute -left-14 top-[38%] z-10">
            <HireBadge />
          </div>
          <Sparkle
            className="absolute -right-6 top-10 w-12 h-12 text-luxury-gold fill-luxury-gold animate-float-slow"
            aria-hidden="true"
          />
        </>
      )}
    </div>
  );
}

/* ---------- Banners 2 & 3: fanned service cards ---------- */

interface ServiceCard {
  title: string;
  tag: string;
  image: string;
  Icon: typeof Camera;
}

// Resting and hover-spread positions for up to four cards.
const FAN = [
  { rest: '-translate-x-[180px] rotate-[-12deg] translate-y-2', open: 'group-hover/fan:-translate-x-[240px] group-hover/fan:rotate-[-14deg]' },
  { rest: '-translate-x-[60px] rotate-[-4deg] -translate-y-2', open: 'group-hover/fan:-translate-x-[80px] group-hover/fan:-translate-y-5' },
  { rest: 'translate-x-[60px] rotate-[4deg] -translate-y-2', open: 'group-hover/fan:translate-x-[80px] group-hover/fan:-translate-y-5' },
  { rest: 'translate-x-[180px] rotate-[12deg] translate-y-2', open: 'group-hover/fan:translate-x-[240px] group-hover/fan:rotate-[14deg]' },
];

function CardFan({ cards, label }: { cards: ServiceCard[]; label: string }) {
  return (
    <div className="relative w-full max-w-[600px] flex flex-col items-center gap-gutter-lg">
      <div
        className="group/fan relative h-[340px] w-full flex items-center justify-center"
        role="list"
        aria-label={label}
      >
        {cards.map((card, i) => (
          <article
            key={card.title}
            role="listitem"
            tabIndex={0}
            className={`absolute w-[170px] h-[250px] rounded-2xl overflow-hidden border border-on-surface/20 bg-surface-container shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:!rotate-0 hover:-translate-y-6 hover:z-20 hover:border-luxury-gold focus-visible:!rotate-0 focus-visible:z-20 focus-visible:border-luxury-gold focus-visible:outline-none ${FAN[i].rest} ${FAN[i].open}`}
            style={{ zIndex: i + 1 }}
          >
            <ResilientImage
              src={card.image}
              alt={card.title}
              fallbackTitle={card.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-surface/70 backdrop-blur-md border border-on-surface/15 px-2 py-0.5 font-body text-[11px] font-semibold text-luxury-gold">
              {card.tag}
            </span>
            <div className="absolute bottom-0 left-0 w-[124px] p-3 flex flex-col items-start gap-2">
              <span className="w-8 h-8 shrink-0 rounded-full bg-luxury-gold text-on-accent flex items-center justify-center">
                <card.Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-label-lg leading-tight text-on-surface">
                {card.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
      <p className="font-body text-label-sm text-on-surface-variant">
        Hover the cards to explore
      </p>
    </div>
  );
}

function CardGridMobile({ cards }: { cards: ServiceCard[] }) {
  return (
    <div className="grid grid-cols-2 gap-gutter-md md:hidden">
      {cards.map((card) => (
        <div
          key={card.title}
          className="relative h-28 rounded-xl overflow-hidden border border-on-surface/15"
        >
          <ResilientImage src={card.image} alt={card.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
          <p className="absolute bottom-2 left-2 right-2 font-headline text-label-lg text-on-surface">
            {card.title}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Shared banner layout ---------- */

interface BannerProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  /** Plain-text version of `title`, used by the letter animation. */
  titleText: string;
  body: string;
  points?: string[];
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  /** Optional background photo on the right. */
  image?: string;
  visual: ReactNode;
  mobileVisual?: ReactNode;
}

function Banner({
  id,
  eyebrow,
  title,
  titleText,
  body,
  points,
  primary,
  secondary,
  image,
  visual,
  mobileVisual,
}: BannerProps) {
  return (
    <section
      id={id}
      className="relative overflow-hidden bg-surface border-b border-outline lg:min-h-[calc(100vh-var(--header-h,110px))] flex items-center"
    >
      {/* Photo on the right, fading into the page on the left */}
      {image ? (
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]" aria-hidden="true">
          <ResilientImage src={image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/70 to-surface/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-surface/40" />
          <div className="absolute inset-0 bg-electric-blue/10 mix-blend-color" />
          <div className="absolute inset-0 bg-surface/75 lg:hidden" />
        </div>
      ) : (
        // No photo: soft brand glows instead, so the collage has a clean stage.
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -right-24 top-1/4 w-[520px] h-[520px] rounded-full bg-electric-blue/15 blur-[120px]" />
          <div className="absolute right-1/4 bottom-0 w-[320px] h-[320px] rounded-full bg-luxury-gold/10 blur-[110px]" />
          <div className="absolute inset-0 bg-hatch opacity-30" />
        </div>
      )}

      <div className="relative w-full max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-gutter-xl items-center">
        <div className="flex flex-col gap-gutter-lg max-w-xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <AnimatedHeading
            text={titleText}
            className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
          >
            {title}
          </AnimatedHeading>
          <AnimatedSubtitle
            text={body}
            className="font-body text-body-lg text-on-surface-variant"
          />
          {points && (
            <ul className="flex flex-wrap gap-gutter-sm">
              {points.map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-1.5 rounded-full border border-on-surface/15 bg-on-surface/5 backdrop-blur-md px-gutter-md py-gutter-xs font-body text-label-sm text-on-surface"
                >
                  <Sparkles className="w-3.5 h-3.5 text-luxury-gold" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
            <a
              href={primary.href}
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary border border-electric-blue shadow-[0_10px_30px_-10px_rgba(8,123,255,0.7)] hover:bg-electric-blue transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span className="font-body text-label-lg">{primary.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={secondary.href}
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-on-surface/30 bg-on-surface/5 text-on-surface backdrop-blur-md hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span className="font-body text-label-lg">{secondary.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          {mobileVisual}
        </div>

        <div className="relative hidden md:flex justify-center lg:justify-end items-center min-h-[380px]">
          {visual}
        </div>
      </div>
    </section>
  );
}

/* ---------- Sticky stacking with smooth scale/dim ---------- */

function StickyStack({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  const wrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let headerH = 110;

    /**
     * Each card sticks just below the header. A card taller than the screen
     * (common on phones) sticks only once its bottom reaches the bottom of the
     * screen, so all of its content is seen before the next card covers it.
     */
    const layout = () => {
      const header = document.getElementById('site-header');
      headerH = header?.offsetHeight ?? 110;
      document.documentElement.style.setProperty('--header-h', `${headerH}px`);
      const vh = window.innerHeight;
      wrapRefs.current.forEach((wrap) => {
        if (!wrap) return;
        wrap.style.top = `${Math.min(headerH, vh - wrap.offsetHeight)}px`;
      });
    };

    const update = () => {
      frame = 0;
      const inners = innerRefs.current;
      const wraps = wrapRefs.current;
      const vh = window.innerHeight;
      for (let i = 0; i < inners.length; i++) {
        const inner = inners[i];
        const next = wraps[i + 1];
        if (!inner) continue;
        if (reduce || !next) {
          inner.style.transform = '';
          inner.style.filter = '';
          continue;
        }
        // 0 when the next card enters from the bottom, 1 when it is fully stacked.
        const nextTop = next.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (vh - nextTop) / Math.max(1, vh - headerH)));
        inner.style.transform = `scale(${1 - 0.06 * p})`;
        inner.style.filter = `brightness(${1 - 0.45 * p})`;
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const relayout = () => {
      layout();
      schedule();
    };

    relayout();
    // Card heights change as images and fonts load or the layout reflows.
    const resizeObserver = new ResizeObserver(relayout);
    wrapRefs.current.forEach((wrap) => wrap && resizeObserver.observe(wrap));
    const header = document.getElementById('site-header');
    if (header) resizeObserver.observe(header);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', relayout);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', relayout);
    };
  }, []);

  return (
    <div className="relative">
      {items.map((child, i) => (
        <div
          key={i}
          ref={(el) => {
            wrapRefs.current[i] = el;
          }}
          className="sticky"
          style={{ zIndex: i + 1, top: 'var(--header-h, 110px)' }}
        >
          <div
            ref={(el) => {
              innerRefs.current[i] = el;
            }}
            className={`origin-top will-change-transform ${
              i > 0
                ? 'rounded-t-[1.75rem] lg:rounded-t-[2.5rem] overflow-hidden shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.8)] border-t border-outline-blue'
                : ''
            }`}
          >
            {child}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Content ---------- */

const VIDEO_CARDS: ServiceCard[] = [
  { title: 'YouTube Video Shoots', tag: 'Shoot', image: PHOTO('1607968565043-36af90dde238', 500), Icon: Clapperboard },
  { title: 'Professional Editing', tag: 'Edit', image: PHOTO('1574717024653-61fd2cf4d44d', 500), Icon: Scissors },
  { title: 'Podcasts & Interviews', tag: 'Record', image: PHOTO('1590602847861-f357a9332bbc', 500), Icon: Mic },
  { title: 'Shorts & Reels', tag: 'Publish', image: PHOTO('1626379953822-baec19c3accd', 500), Icon: Play },
];

const PHOTO_CARDS: ServiceCard[] = [
  { title: 'Pre-Wedding Shoots', tag: 'Pre-Wedding', image: PHOTO('1606216794074-735e91aa2c92', 500), Icon: Heart },
  { title: 'Wedding & All Ceremonies', tag: 'Wedding', image: PHOTO('1610173827043-9db50e0d8ef9', 500), Icon: Camera },
  { title: 'Post-Wedding Shoots', tag: 'Post-Wedding', image: PHOTO('1591604466107-ec97de577aff', 500), Icon: Sparkles },
  { title: 'Custom Photo Frames', tag: 'Frames', image: PHOTO('1513519245088-0e12902e5a38', 500), Icon: Frame },
];

export function FeatureBanners() {
  return (
    <StickyStack>
      <Banner
        id="performance"
        eyebrow="Performance Marketing"
        titleText="Data-Driven Campaigns. Measurable Growth."
        title={
          <>
            Data-Driven Campaigns.{' '}
            <span className="text-electric-blue">Measurable Growth.</span>
          </>
        }
        body="We plan, launch and optimise Google & Meta ad campaigns around one goal — revenue. Every rupee is tracked, every audience is tested, and every report shows exactly what your marketing is earning."
        primary={{ label: 'Get A Free Audit', href: '#contact' }}
        secondary={{ label: 'See Our Work', href: '#portfolio' }}
        visual={<PerformanceCard size="desktop" />}
        mobileVisual={<PerformanceCard size="mobile" />}
      />
      <Banner
        id="youtube-video"
        eyebrow="YouTube Video Production"
        titleText="Shoot. Edit. Go Viral."
        title={
          <>
            Shoot. Edit.{' '}
            <span className="text-electric-blue">Go Viral.</span>
          </>
        }
        body="End-to-end YouTube production for brands and creators — on-location video shoots, cinematic editing, colour grading, thumbnails and Shorts, delivered ready to publish on your channel."
        points={['Video shoots', 'Editing & colour grading', 'Thumbnails', 'Shorts & Reels']}
        primary={{ label: 'Book A Video Shoot', href: '#contact' }}
        secondary={{ label: 'See Our Work', href: '#portfolio' }}
        image={PHOTO('1601506521793-dc748fc80b67')}
        visual={<CardFan cards={VIDEO_CARDS} label="YouTube video services" />}
        mobileVisual={<CardGridMobile cards={VIDEO_CARDS} />}
      />
      <Banner
        id="wedding-photography"
        eyebrow="Wedding & Event Photography"
        titleText="Your Moments. Framed Forever."
        title={
          <>
            Your Moments.{' '}
            <span className="text-luxury-gold">Framed Forever.</span>
          </>
        }
        body="Pre-wedding and post-wedding shoots, full coverage of every ceremony — engagement, haldi, mehndi, wedding and reception — plus premium photo frames and albums to keep your memories on the wall."
        points={['Pre & post wedding', 'All ceremonies', 'Albums', 'Photo frames']}
        primary={{ label: 'Book Your Date', href: '#contact' }}
        secondary={{ label: 'View Pricing', href: '#pricing' }}
        image={PHOTO('1587271407850-8d438ca9fdf2')}
        visual={<CardFan cards={PHOTO_CARDS} label="Wedding photography services" />}
        mobileVisual={<CardGridMobile cards={PHOTO_CARDS} />}
      />
    </StickyStack>
  );
}
