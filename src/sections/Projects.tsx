import { useState } from 'react';
import { Lightbox, ChevronIcon } from '../components/Lightbox';
import { useReveal } from '../hooks/useReveal';
import { projects, sectors, sectorMeta } from '../data/projects';
import type { Project, Sector } from '../data/projects';

function ExternalLinkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

const styles = {
  section: "bg-paper py-20 md:py-28 px-6 md:px-8",
  inner: "max-w-5xl mx-auto",

  label: "font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-4 reveal",
  heading: "text-[2.1rem] md:text-[2.6rem] font-semibold tracking-[-0.02em] leading-[1.12] text-ink mb-4 reveal",
  subheading: "text-[1.0625rem] leading-relaxed text-body max-w-2xl mb-9 reveal",

  filterRow: "flex flex-wrap gap-2 mb-10 reveal",
  grid: "grid sm:grid-cols-2 gap-5",

  /* Hairline border and a lift on hover. No drop shadow at rest, which is
     what made the old cards read as a template. */
  card: "group bg-surface rounded-2xl border border-rule hover:border-rule-strong hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden",
  shotArea: "relative w-full h-56 bg-band border-b border-rule overflow-hidden",
  shot: "w-full h-full object-contain",
  carouselBtn: "absolute top-1/2 -translate-y-1/2 bg-ink/50 hover:bg-ink/70 text-white rounded-full w-7 h-7 flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100",
  dotRow: "absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5",
  dot: "w-1.5 h-1.5 rounded-full transition-colors",
  emptyShot: "w-full h-56 bg-band border-b border-rule flex items-center justify-center text-muted text-sm",

  body: "px-6 pt-5 pb-4 flex-1",
  badge: "inline-flex items-center gap-1.5 text-[0.7rem] font-semibold px-2.5 py-1 rounded-full border mb-3.5",
  name: "text-[1.2rem] font-semibold tracking-[-0.01em] text-ink mb-1",
  tagline: "text-[0.825rem] text-muted mb-3 font-medium",
  description: "text-[0.9rem] leading-relaxed text-body",

  bottom: "px-6 py-4 border-t border-rule flex items-center justify-between gap-3",
  techRow: "flex flex-wrap gap-1.5",
  techPill: "text-[0.7rem] bg-band text-body border border-rule px-2 py-0.5 rounded-full font-medium",
  liveLink: "flex items-center gap-1.5 text-[0.75rem] font-semibold text-accent hover:text-accent-hover transition-colors flex-shrink-0",

  legend: "mt-12 flex flex-wrap gap-2.5 justify-center reveal",
};

function FilterButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-[0.825rem] font-medium transition-colors duration-200 border ${
        active
          ? 'bg-ink text-paper border-ink'
          : 'bg-surface text-body border-rule hover:border-rule-strong hover:text-ink'
      }`}
    >
      {label}
    </button>
  );
}

function ScreenshotCarousel({ screenshots, name, onOpen }: {
  screenshots: string[];
  name: string;
  onOpen: (index: number) => void;
}) {
  const [current, setCurrent] = useState(0);
  const hasMultiple = screenshots.length > 1;

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((c) => (c === 0 ? screenshots.length - 1 : c - 1));
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((c) => (c === screenshots.length - 1 ? 0 : c + 1));
  };

  return (
    <div className={styles.shotArea}>
      <img
        src={screenshots[current]}
        alt={`${name} screenshot ${current + 1}`}
        loading="lazy"
        className={`${styles.shot} cursor-zoom-in`}
        onClick={() => onOpen(current)}
      />
      {hasMultiple && (
        <>
          <button onClick={prev} className={`${styles.carouselBtn} left-2`} aria-label="Previous screenshot">
            <ChevronIcon direction="left" />
          </button>
          <button onClick={next} className={`${styles.carouselBtn} right-2`} aria-label="Next screenshot">
            <ChevronIcon direction="right" />
          </button>
          <div className={styles.dotRow}>
            {screenshots.map((_, i) => (
              <span key={i} className={`${styles.dot} ${i === current ? 'bg-ink/70' : 'bg-ink/25'}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const meta = sectorMeta[project.sector];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className={styles.card}>
      {project.screenshots && project.screenshots.length > 0 ? (
        <>
          <ScreenshotCarousel
            screenshots={project.screenshots}
            name={project.name}
            onOpen={(i) => setLightboxIndex(i)}
          />
          {lightboxIndex !== null && (
            <Lightbox
              screenshots={project.screenshots}
              startIndex={lightboxIndex}
              name={project.name}
              onClose={() => setLightboxIndex(null)}
            />
          )}
        </>
      ) : (
        <div className={styles.emptyShot}>Screenshots coming soon</div>
      )}

      <div className={styles.body}>
        <div className={`${styles.badge} ${meta.bg} ${meta.color} ${meta.border}`}>
          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${meta.dot}`} />
          {project.sector}
        </div>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.description}>{project.description}</p>
      </div>

      <div className={styles.bottom}>
        <div className={styles.techRow}>
          {project.tech.map((t) => (
            <span key={t} className={styles.techPill}>{t}</span>
          ))}
        </div>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>
            Live <ExternalLinkIcon />
          </a>
        )}
      </div>
    </div>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState<Sector>('All');
  const revealRef = useReveal<HTMLDivElement>(70);

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.sector === activeFilter);

  return (
    <section id="projects" className={styles.section}>
      <div ref={revealRef} className={styles.inner}>
        <p className={styles.label} data-reveal>Work</p>
        <h2 className={styles.heading} data-reveal>Built across industries</h2>
        <p className={styles.subheading} data-reveal>
          Restaurant tech, industrial IoT, healthcare and EV fleet management. Different
          sectors, different stacks, different scales.
        </p>

        <div className={styles.filterRow} data-reveal>
          {sectors.map((sector) => (
            <FilterButton
              key={sector}
              label={sector}
              active={activeFilter === sector}
              onClick={() => setActiveFilter(sector)}
            />
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className={styles.legend} data-reveal>
          {(Object.entries(sectorMeta) as [string, typeof sectorMeta[keyof typeof sectorMeta]][]).map(([sector, meta]) => (
            <div key={sector} className={`flex items-center gap-2 text-[0.7rem] font-medium px-3 py-1.5 rounded-full border ${meta.bg} ${meta.color} ${meta.border}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
              {sector}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
