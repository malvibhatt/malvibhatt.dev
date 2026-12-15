import { SiAngular, SiTypescript, SiJavascript, SiReact, SiNodedotjs, SiMongodb, SiHtml5, SiCss, SiClaude, SiGithubcopilot } from 'react-icons/si';
import { LuBrainCircuit, LuWorkflow, LuBlocks, LuDraftingCompass, LuLayers } from 'react-icons/lu';
import type { IconType } from 'react-icons';
import { useReveal } from '../hooks/useReveal';

type Skill = { name: string; icon: IconType; color: string };
type SkillGroup = { group: string; skills: Skill[] };

/* Grouped rather than one long icon wall, so a reader scanning quickly can tell
   what kind of engineer this is without recognising any of the logos. */
const skillGroups: SkillGroup[] = [
  {
    group: 'Frontend',
    skills: [
      { name: 'React',      icon: SiReact,      color: '#61dafb' },
      { name: 'Angular',    icon: SiAngular,    color: '#dd0031' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#e8b008' },
      { name: 'HTML',       icon: SiHtml5,      color: '#e34f26' },
      { name: 'CSS',        icon: SiCss,        color: '#1572b6' },
    ],
  },
  {
    group: 'Architecture at scale',
    skills: [
      { name: 'Micro Frontends',        icon: LuBlocks,          color: '#c2810b' },
      { name: 'Frontend System Design', icon: LuDraftingCompass, color: '#0f8a7a' },
      { name: 'Frontend Architecture',  icon: LuLayers,          color: '#5457d6' },
    ],
  },
  {
    group: 'AI in the workflow',
    skills: [
      { name: 'LLM Integration', icon: LuBrainCircuit,  color: '#7c3aed' },
      { name: 'Tool Calling',    icon: LuWorkflow,      color: '#0284c7' },
      { name: 'Claude Code',     icon: SiClaude,        color: '#d97757' },
      { name: 'GitHub Copilot',  icon: SiGithubcopilot, color: '#3b3f45' },
    ],
  },
  {
    group: 'Backend & data',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#3c873a' },
      { name: 'MongoDB', icon: SiMongodb,   color: '#47a248' },
    ],
  },
];

const stats = [
  { value: '10',  label: 'Years of experience' },
  { value: '5',   label: 'Companies' },
  { value: '10+', label: 'Projects delivered' },
];

const styles = {
  section: "bg-paper py-20 md:py-28 px-6 md:px-8",
  inner: "max-w-5xl mx-auto grid md:grid-cols-[1.05fr_1fr] gap-14 md:gap-20 items-start",

  label: "font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-5 reveal",
  heading: "text-[2.1rem] md:text-[2.6rem] font-semibold tracking-[-0.02em] leading-[1.12] text-ink mb-7 reveal",
  bio: "text-[1.0625rem] leading-relaxed text-body mb-5 reveal",

  location: "flex items-start gap-3 text-[0.95rem] leading-relaxed text-body bg-band border border-rule rounded-xl px-5 py-4 mt-7 reveal",

  statsRow: "flex flex-wrap gap-x-10 gap-y-6 mt-10 pt-8 border-t border-rule reveal",
  statValue: "font-display text-[2.4rem] leading-none text-ink mb-2",
  statLabel: "text-[0.8rem] text-muted",

  skillsLabel: "font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-7 reveal",
  groupBlock: "mb-7 last:mb-0 reveal",
  groupName: "text-[0.8rem] font-semibold tracking-wide text-ink mb-3",
  pillRow: "flex flex-wrap gap-2",
  pill: "inline-flex items-center gap-2 bg-surface border border-rule rounded-full pl-2.5 pr-3.5 py-1.5 text-[0.825rem] font-medium text-body hover:border-rule-strong transition-colors duration-200",
};

function About() {
  const revealRef = useReveal<HTMLDivElement>(70);

  return (
    <section id="about" className={styles.section}>
      <div ref={revealRef} className={styles.inner}>

        <div>
          <p className={styles.label} data-reveal>About</p>
          <h2 className={styles.heading} data-reveal>
            Ten years making<br />complicated software<br />feel straightforward
          </h2>

          <p className={styles.bio} data-reveal>
            I'm a software engineer with deep expertise in frontend architecture: reusable
            component systems, real-time dashboards, and micro frontend platforms in Angular
            and React that hold up across large teams. Earlier in my career I built backend
            services with Node.js and MongoDB, and I'm growing back into full stack with
            TypeScript across the whole thing.
          </p>
          <p className={styles.bio} data-reveal>
            I've shipped across mobility and EV infrastructure at Siemens, food and
            hospitality tech, industrial IoT, healthtech, and full-stack SaaS. I care about
            code quality, performance, and products that stay maintainable after launch.
            Outside of work I'm usually building something with LLMs and agents. Curiosity
            is my favourite framework.
          </p>

          <p className={styles.location} data-reveal>
            <span aria-hidden="true" className="text-accent mt-0.5">◆</span>
            <span>
              Open to hybrid roles in Toronto, Ottawa, Kitchener, Waterloo, Cambridge and
              Vancouver, or remote anywhere in Canada.
            </span>
          </p>

          <div className={styles.statsRow} data-reveal>
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className={styles.statValue}>{stat.value}</p>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className={styles.skillsLabel} data-reveal>Core skills</p>
          {skillGroups.map((group) => (
            <div key={group.group} className={styles.groupBlock} data-reveal>
              <h3 className={styles.groupName}>{group.group}</h3>
              <div className={styles.pillRow}>
                {group.skills.map((skill) => (
                  <span key={skill.name} className={styles.pill}>
                    <skill.icon size={15} color={skill.color} aria-hidden="true" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;
