import { useState } from 'react';
import { Lightbox, ChevronIcon } from '../components/Lightbox';
import { useReveal } from '../hooks/useReveal';
import { features } from '../data/features';
import type { Feature } from '../data/features';

/* Icons kept inline to avoid another dependency. */
function IconProblem() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}
function IconChallenge() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}
function IconSolution() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function IconImpact() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

const styles = {
  section: "bg-band border-y border-rule py-20 md:py-28 px-6 md:px-8",
  inner: "max-w-5xl mx-auto",

  label: "font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-4",
  heading: "text-[2.1rem] md:text-[2.6rem] font-semibold tracking-[-0.02em] leading-[1.12] text-ink mb-4",
  subheading: "text-[1.0625rem] leading-relaxed text-body max-w-2xl",

  navBtn: "w-9 h-9 rounded-full border border-rule bg-surface text-muted hover:text-ink hover:border-rule-strong flex items-center justify-center transition-colors duration-200",
  counter: "font-mono text-xs text-muted tabular-nums",

  card: "bg-surface border border-rule rounded-2xl overflow-hidden",
  cardHeader: "px-7 py-6 border-b border-rule flex flex-wrap items-start justify-between gap-4",
  project: "font-mono text-[11px] tracking-[0.12em] uppercase text-muted mb-2",
  featureTitle: "text-[1.4rem] font-semibold tracking-[-0.01em] text-ink",
  badge: "font-mono text-[10px] tracking-[0.1em] uppercase bg-accent-soft text-accent border border-accent/20 px-3 py-1.5 rounded-full",

  techRow: "flex flex-wrap gap-2 px-7 py-4 border-b border-rule bg-band/60",
  techPill: "text-[0.75rem] font-medium bg-surface text-body border border-rule px-2.5 py-1 rounded-full",

  tabRow: "flex border-b border-rule overflow-x-auto",
  tabBase: "flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors duration-200 border-b-2 -mb-px",
  tabOn: "text-accent border-accent",
  tabOff: "text-muted border-transparent hover:text-ink",

  panel: "px-7 py-7 min-h-56",
  prose: "text-[0.975rem] leading-loose text-body max-w-3xl",

  challengeCard: "bg-band border border-rule rounded-xl p-5",
  challengeNum: "w-6 h-6 rounded-full bg-accent-soft text-accent font-mono text-[11px] font-medium flex items-center justify-center flex-shrink-0",
  challengeTitle: "text-[0.9rem] font-semibold text-ink",
  challengeDesc: "text-[0.9rem] leading-relaxed text-body",

  pointList: "bg-band border border-rule rounded-xl p-5 mt-6",
  point: "flex items-start gap-3 text-[0.925rem] leading-relaxed text-body mb-3 last:mb-0",
  pointDot: "w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2",

  impactBar: "mx-7 mb-7 flex items-center gap-3 bg-accent-soft border border-accent/20 rounded-xl px-5 py-4",
  impactKicker: "font-mono text-[10px] tracking-[0.12em] uppercase text-muted mb-1",
  impactLink: "text-sm font-semibold text-accent hover:text-accent-hover hover:underline transition-colors",

  dot: "rounded-full transition-all duration-200",
};

function ScreenshotCarousel({ screenshots, title, disclaimer }: {
  screenshots: string[];
  title: string;
  disclaimer?: string;
}) {
  const [current, setCurrent] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const hasMultiple = screenshots.length > 1;

  const prev = () => setCurrent((c) => (c === 0 ? screenshots.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === screenshots.length - 1 ? 0 : c + 1));

  return (
    <div className="mx-7 mb-6">
      <div className="relative rounded-xl overflow-hidden border border-rule bg-band">
        <img
          src={screenshots[current]}
          alt={`${title} screenshot ${current + 1}`}
          loading="lazy"
          className="w-full object-contain max-h-96 cursor-zoom-in"
          onClick={() => setLightboxIndex(current)}
        />
        {hasMultiple && (
          <>
            <button onClick={prev} className="absolute top-1/2 left-3 -translate-y-1/2 bg-ink/55 hover:bg-ink/75 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors" aria-label="Previous">
              <ChevronIcon direction="left" />
            </button>
            <button onClick={next} className="absolute top-1/2 right-3 -translate-y-1/2 bg-ink/55 hover:bg-ink/75 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors" aria-label="Next">
              <ChevronIcon direction="right" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {screenshots.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${i === current ? 'bg-white' : 'bg-white/45'}`}
                  aria-label={`Screenshot ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
      {disclaimer && <p className="text-muted text-xs italic mt-3 text-center">{disclaimer}</p>}
      {lightboxIndex !== null && (
        <Lightbox
          screenshots={screenshots}
          startIndex={lightboxIndex}
          name={title}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}

type TabKey = 'problem' | 'challenges' | 'solution';

const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'problem',    label: 'The problem',    icon: <IconProblem /> },
  { key: 'challenges', label: 'The challenges', icon: <IconChallenge /> },
  { key: 'solution',   label: 'The solution',   icon: <IconSolution /> },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const [activeTab, setActiveTab] = useState<TabKey>('problem');

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <p className={styles.project}>{feature.project}</p>
          <h3 className={styles.featureTitle}>{feature.title}</h3>
        </div>
        <span className={styles.badge}>Case study</span>
      </div>

      <div className={styles.techRow}>
        {feature.tech.map((t) => (
          <span key={t} className={styles.techPill}>{t}</span>
        ))}
      </div>

      <div className={styles.tabRow}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`${styles.tabBase} ${activeTab === tab.key ? styles.tabOn : styles.tabOff}`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.panel}>
        {activeTab === 'problem' && (
          <p className={styles.prose}>{feature.problem}</p>
        )}

        {activeTab === 'challenges' && (
          <div className="grid md:grid-cols-2 gap-5">
            {feature.challenges.map((c, i) => (
              <div key={i} className={styles.challengeCard}>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className={styles.challengeNum}>{i + 1}</span>
                  <p className={styles.challengeTitle}>{c.title}</p>
                </div>
                <p className={styles.challengeDesc}>{c.description}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'solution' && (
          <div className="max-w-3xl">
            <p className={styles.prose}>{feature.solution}</p>
            <div className={styles.pointList}>
              {feature.solutionPoints.map((point, i) => (
                <div key={i} className={styles.point}>
                  <span className={styles.pointDot} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {feature.screenshots && feature.screenshots.length > 0 && (
        <ScreenshotCarousel
          screenshots={feature.screenshots}
          title={feature.title}
          disclaimer={feature.screenshotDisclaimer}
        />
      )}

      {feature.impactUrl && (
        <div className={styles.impactBar}>
          <span className="text-accent flex-shrink-0"><IconImpact /></span>
          <div className="flex-1">
            <p className={styles.impactKicker}>{feature.impactKicker ?? 'Customer impact'}</p>
            <a href={feature.impactUrl} target="_blank" rel="noopener noreferrer" className={styles.impactLink}>
              {feature.impactLabel}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function Features() {
  const totalSlides = features.length + 1;
  const [current, setCurrent] = useState(0);
  const revealRef = useReveal<HTMLDivElement>(80);

  const prev = () => setCurrent((c) => (c === 0 ? totalSlides - 1 : c - 1));
  const next = () => setCurrent((c) => (c === totalSlides - 1 ? 0 : c + 1));

  return (
    <section id="features" className={styles.section}>
      <div ref={revealRef} className={styles.inner}>

        <div className="flex items-end justify-between flex-wrap gap-5 mb-12">
          <div className="reveal" data-reveal>
            <p className={styles.label}>Case studies</p>
            <h2 className={styles.heading}>Problems solved, impact delivered</h2>
            <p className={styles.subheading}>
              A look behind the scenes: the real constraints, the decisions that followed,
              and what they changed for the people using the product.
            </p>
          </div>
          <div className="flex items-center gap-3 reveal" data-reveal>
            <span className={styles.counter}>{String(current + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}</span>
            <button onClick={prev} className={styles.navBtn} aria-label="Previous case study">
              <ChevronIcon direction="left" />
            </button>
            <button onClick={next} className={styles.navBtn} aria-label="Next case study">
              <ChevronIcon direction="right" />
            </button>
          </div>
        </div>

        <div className="reveal" data-reveal>
          {features.map((feature, i) => (
            <div key={feature.id} className={current === i ? 'block' : 'hidden'}>
              <FeatureCard feature={feature} />
            </div>
          ))}

          {current === features.length && (
            <div className="rounded-2xl border border-dashed border-rule-strong bg-surface/50 px-10 py-20 flex flex-col items-center justify-center text-center">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-6">Coming next</p>
              <div className="flex flex-wrap gap-3 justify-center mb-5">
                {['RBAC', 'i18n Multi-Language Support'].map((label) => (
                  <span key={label} className="text-sm font-medium px-4 py-2 rounded-full bg-band text-body border border-rule">
                    {label}
                  </span>
                ))}
              </div>
              <p className="text-muted text-sm">More write-ups on the way</p>
            </div>
          )}
        </div>

        <div className="flex justify-center gap-2 mt-9">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`${styles.dot} ${i === current ? 'w-6 h-1.5 bg-accent' : 'w-1.5 h-1.5 bg-rule-strong hover:bg-muted'}`}
              aria-label={`Go to case study ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Features;
