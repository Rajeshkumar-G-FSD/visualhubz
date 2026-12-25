import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import {
  ALL_CATALOG_SERVICES,
  FORM_VALUE_FOR_SERVICE,
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  groupOfService,
  type CatalogService,
} from '../data/agencyData';
import { subscribePublicGallery, type GalleryItem } from '../lib/firebase';
import { fallbackImageUrl } from '../lib/drive';
import { SmartImage } from './SmartImage';
import { AnimatedHeading, TypedLabel } from './AnimatedText';

/** One card in the grid: either a sample project or an admin gallery item. */
interface ShowcaseItem {
  id: string;
  filterId: string;
  categoryLabel: string;
  title: string;
  image: string;
  fallbackImage?: string;
  imageAlt: string;
  description: string;
  accent: 'gold' | 'cyan';
  impactMetric?: string;
  deliverables?: string[];
  formServiceValue: string;
}

const SAMPLE_ITEMS: ShowcaseItem[] = PORTFOLIO_PROJECTS.map((p) => ({
  id: p.id,
  filterId: p.category,
  categoryLabel: p.categoryLabel,
  title: p.title,
  image: p.image,
  imageAlt: p.imageAlt,
  description: p.description,
  accent: p.accent,
  impactMetric: p.impactMetric,
  deliverables: p.deliverables,
  formServiceValue: p.formServiceValue,
}));

const fromGallery = (g: GalleryItem): ShowcaseItem => ({
  id: g.id,
  filterId: g.category,
  categoryLabel: g.category,
  title: g.title,
  image: g.imageUrl,
  fallbackImage: fallbackImageUrl(g.driveId),
  imageAlt: g.title,
  description: g.description,
  accent: groupOfService(g.category) === 'Our Services' ? 'gold' : 'cyan',
  formServiceValue: FORM_VALUE_FOR_SERVICE[g.category as CatalogService] ?? 'Graphic Design',
});

interface PortfolioSectionProps {
  onStartSimilarProject: (serviceFormValue: string) => void;
}

export function PortfolioSection({
  onStartSimilarProject,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<ShowcaseItem | null>(null);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);

  // Live gallery managed from the admin portal.
  useEffect(() => subscribePublicGallery(setGallery), []);

  const usingGallery = gallery.length > 0;
  const items = useMemo(() => (usingGallery ? gallery.map(fromGallery) : SAMPLE_ITEMS), [usingGallery, gallery]);
  const filters = useMemo(() => {
    if (!usingGallery) return PORTFOLIO_FILTERS.map((f) => ({ id: f.id as string, label: f.label }));
    const present = new Set(gallery.map((g) => g.category));
    return [
      { id: 'all', label: 'All Work' },
      ...ALL_CATALOG_SERVICES.filter((s) => present.has(s.name)).map((s) => ({ id: s.name as string, label: s.name as string })),
    ];
  }, [usingGallery, gallery]);

  // If the chosen category disappears (e.g. its last image was removed), show all.
  useEffect(() => {
    if (!filters.some((f) => f.id === activeFilter)) setActiveFilter('all');
  }, [filters, activeFilter]);

  const visibleProjects =
    activeFilter === 'all' ? items : items.filter((item) => item.filterId === activeFilter);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="portfolio"
      className="py-section lg:py-section-lg bg-surface-container border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <TypedLabel
              text="OUR CREATIVE WORK"
              className="font-label text-label-sm text-neon-cyan tracking-widest"
            />
            <AnimatedHeading
              text="CREATIVITY THAT SPEAKS FOR YOUR BRAND."
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              CREATIVITY THAT SPEAKS FOR{' '}
              <span className="text-luxury-gold">YOUR BRAND.</span>
            </AnimatedHeading>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="Portfolio Categories"
          >
            {filters.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-gutter-md py-gutter-sm rounded-full font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                    isSelected
                      ? 'bg-primary text-on-primary border border-electric-blue'
                      : 'bg-surface text-on-surface-variant border border-outline hover:border-neon-cyan'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {visibleProjects.map((project) => {
            const isGold = project.accent === 'gold';
            return (
              <article
                key={project.id}
                className={`group relative overflow-hidden rounded-xl bg-surface border border-outline ${
                  isGold
                    ? 'hover:border-luxury-gold'
                    : 'hover:border-electric-blue'
                } transition-colors duration-surface-enter flex flex-col`}
              >
                <div className="overflow-hidden">
                  <SmartImage
                    src={project.image}
                    fallbackSrc={project.fallbackImage}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-sm">
                    <span
                      className={`font-label text-label-sm ${
                        isGold ? 'text-luxury-gold' : 'text-neon-cyan'
                      }`}
                    >
                      {project.categoryLabel}
                    </span>
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {project.title}
                    </h3>
                    {usingGallery && project.description && (
                      <p className="font-body text-body-md text-on-surface-variant line-clamp-2">
                        {project.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="self-start inline-flex items-center gap-gutter-xs font-body text-label-lg text-neon-cyan hover:text-luxury-gold mt-gutter-xs py-1 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
          className="fixed inset-0 z-50 flex justify-center overflow-y-auto overscroll-contain p-gutter-lg bg-surface/80 backdrop-blur-md"
        >
          {/* my-auto centres the card, but lets it scroll when taller than the screen */}
          <div className="my-auto max-w-lg w-full p-gutter-xl rounded-xl bg-surface-container border border-outline-gold flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm text-neon-cyan">
                {selectedProject.categoryLabel}
              </span>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
                className="p-gutter-xs rounded-full bg-surface text-on-surface border border-outline hover:border-neon-cyan transition-colors duration-state-change min-w-[40px] min-h-[40px] inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden rounded-lg border border-outline">
              <SmartImage
                src={selectedProject.image}
                fallbackSrc={selectedProject.fallbackImage}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className={`w-full object-cover ${usingGallery ? 'max-h-[50vh]' : 'h-48'}`}
              />
            </div>

            <h3
              id="modal-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {selectedProject.title}
            </h3>

            <p className="font-body text-body-md text-on-surface-variant">
              {selectedProject.description}
            </p>

            {(selectedProject.impactMetric || selectedProject.deliverables?.length) && (
            <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline">
              <div className="font-label text-label-sm text-luxury-gold tabular-nums">
                {selectedProject.impactMetric}
              </div>
              <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs text-label-sm text-on-surface-variant">
                {selectedProject.deliverables?.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-neon-cyan shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            )}

            <button
              type="button"
              onClick={() => {
                const serviceValue = selectedProject.formServiceValue;
                setSelectedProject(null);
                onStartSimilarProject(serviceValue);
              }}
              className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded bg-accent text-on-accent font-body text-label-lg border border-luxury-gold hover:opacity-90 transition-opacity duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
            >
              START A SIMILAR PROJECT
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
