import { useReveal } from '../hooks/useReveal';
import { VisualLiveData, VisualSharedBuild, VisualAIAssist } from '../components/OfferVisuals';

type Offering = {
  num: string;
  title: string;
  body: string;
  visual: () => React.ReactElement;
  /** Where the work happened. Shown as a small label above the proof. */
  where: string;
  /** What was actually built. Qualitative until the numbers land. */
  proof: string;
  /**
   * Hard figure, shown as a pull-quote when present.
   * Drop a string in here as the numbers arrive, nothing else needs changing.
   */
  metric: string | null;
  link: { href: string; label: string } | null;
};

/* Written for someone who doesn't write code: no framework names, no
   architecture vocabulary. Just what the work actually gets a team. */
const offerings: Offering[] = [
  {
    num: '01',
    title: 'Build the difficult screens',
    body:
      'Live maps, real-time dashboards, tools with a lot of data on them. The pages ' +
      'that usually end up slow and confusing, built so they stay fast and obvious.',
    visual: VisualLiveData,
    where: 'Siemens · Fleet management',
    proof:
      'A live depot map showing every charging bay and its status as it changes, ' +
      'with custom map layers that stay readable at any zoom level.',
    metric: null,
    link: { href: '#features', label: 'See the case study' },
  },
  {
    num: '02',
    title: 'Set up how the team builds',
    body:
      'Shared building blocks and a clear front-end structure, so several teams can ' +
      'ship at the same time without tripping over each other or repeating work.',
    visual: VisualSharedBuild,
    where: 'Micro frontend platform',
    proof:
      'Angular and React running together on one page, each app deployed on its own ' +
      'schedule, sharing one login and one set of components.',
    metric: null,
    link: { href: '#features', label: 'See the case study' },
  },
  {
    num: '03',
    title: 'Put AI to work',
    body:
      'Practical use of AI assistants and language models, both inside the product ' +
      'and in how the work gets done day to day.',
    visual: VisualAIAssist,
    where: 'Side projects and daily practice',
    proof:
      'Building agent features with LLMs and tool calling in my own projects, and ' +
      'using coding agents daily to move faster on real work.',
    metric: null,
    link: { href: '#about', label: 'See the toolkit' },
  },
];

const styles = {
  section: "bg-band border-y border-rule py-20 md:py-24 px-6 md:px-8",
  inner: "max-w-5xl mx-auto",

  label: "font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-3 reveal",
  lede: "text-[1.0625rem] leading-relaxed text-body max-w-2xl mb-11 reveal",

  grid: "grid md:grid-cols-3 gap-5",
  card: "group flex flex-col bg-surface border border-rule rounded-2xl overflow-hidden hover:border-rule-strong transition-colors duration-200 reveal",

  visualWrap: "p-3 pb-0",
  bodyWrap: "px-6 pt-5 pb-6 flex-1 flex flex-col",

  num: "font-mono text-[11px] tracking-[0.1em] text-accent mb-2.5",
  title: "text-[1.2rem] font-semibold tracking-[-0.01em] text-ink mb-2.5",
  text: "text-[0.925rem] leading-relaxed text-body mb-5",

  proofBlock: "mt-auto pt-5 border-t border-rule",
  where: "font-mono text-[10px] tracking-[0.12em] uppercase text-accent mb-2",
  proof: "text-[0.85rem] leading-relaxed text-body",
  metric: "font-display text-[1.6rem] leading-none text-ink mt-3",

  link: "inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-accent hover:text-accent-hover transition-colors mt-4",
  arrow: "transition-transform duration-200 group-hover:translate-x-0.5",
};

function Offer() {
  const revealRef = useReveal<HTMLDivElement>(110);

  return (
    <section id="offer" className={styles.section}>
      <div ref={revealRef} className={styles.inner}>
        <p className={styles.label} data-reveal>What I can do for your team</p>
        <p className={styles.lede} data-reveal>
          Three things I get hired for, and what each one looked like in practice.
        </p>

        <div className={styles.grid}>
          {offerings.map((item) => {
            const Visual = item.visual;
            return (
              <article key={item.num} className={styles.card} data-reveal>
                <div className={styles.visualWrap}>
                  <Visual />
                </div>

                <div className={styles.bodyWrap}>
                  <p className={styles.num}>{item.num}</p>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.text}>{item.body}</p>

                  <div className={styles.proofBlock}>
                    <p className={styles.where}>{item.where}</p>
                    <p className={styles.proof}>{item.proof}</p>
                    {item.metric && <p className={styles.metric}>{item.metric}</p>}

                    {item.link && (
                      <a href={item.link.href} className={styles.link}>
                        {item.link.label}
                        <span className={styles.arrow} aria-hidden="true">&rarr;</span>
                      </a>
                    )}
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

export default Offer;
