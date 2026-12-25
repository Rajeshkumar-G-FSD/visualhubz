import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type PortfolioFilterId,
  type PortfolioProject,
} from '../data/agencyData';
import { ResilientImage } from './ResilientImage';
import { AnimatedHeading, TypedLabel } from './AnimatedText';

interface PortfolioSectionProps {
  onStartSimilarProject: (serviceFormValue: string) => void;
}

export function PortfolioSection({
  onStartSimilarProject,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilterId>('all');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const visibleProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);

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
            {PORTFOLIO_FILTERS.map((filter) => {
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
                  <ResilientImage
                    src={project.image}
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
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-surface/80 backdrop-blur-md"
        >
          <div className="max-w-lg w-full p-gutter-xl rounded-xl bg-surface-container border border-outline-gold flex flex-col gap-gutter-md">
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
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className="w-full h-48 object-cover"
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

            <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline">
              <div className="font-label text-label-sm text-luxury-gold tabular-nums">
                {selectedProject.impactMetric}
              </div>
              <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs text-label-sm text-on-surface-variant">
                {selectedProject.deliverables.map((item) => (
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
