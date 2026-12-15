import { useState } from 'react';
import ResumeModal from '../components/ResumeModal';
import { useReveal } from '../hooks/useReveal';
import profilePicture from '../assets/profile-picture.webp';

/* Short, concrete credibility markers. A recruiter reads these before
   they read the paragraph, so keep them to four and keep them scannable. */
const proofPoints = [
  'Siemens',
  '10 years',
  'React & Angular',
  'Hybrid or remote · Canada',
];

const styles = {
  section: "relative bg-paper pt-28 pb-20 md:pt-36 md:pb-28 px-6 md:px-8 overflow-hidden",
  inner: "relative max-w-5xl mx-auto grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-center",

  eyebrow: "font-mono text-[11px] tracking-[0.14em] uppercase text-accent mb-5 reveal",
  name: "text-[3.25rem] leading-[1.02] md:text-7xl font-semibold tracking-[-0.02em] text-ink mb-4 reveal",
  role: "text-[1.4rem] md:text-[1.6rem] font-light leading-snug text-body mb-6 max-w-[24ch] reveal",
  bio: "text-[1.0625rem] md:text-lg leading-relaxed text-body max-w-[46ch] mb-9 reveal",

  btnRow: "flex flex-wrap gap-3 mb-11 reveal",
  primaryBtn: "inline-flex items-center justify-center bg-accent text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide hover:bg-accent-hover transition-colors duration-200",
  secondaryBtn: "inline-flex items-center justify-center border border-rule-strong text-ink px-7 py-3.5 rounded-full text-sm font-medium tracking-wide hover:border-ink transition-colors duration-200",

  proofRow: "flex flex-wrap gap-x-7 gap-y-3 font-mono text-[11px] tracking-[0.07em] uppercase text-muted reveal",
  proofItem: "flex items-center gap-2.5",
  proofDot: "w-1 h-1 rounded-full bg-accent flex-shrink-0",

  photoWrap: "justify-self-center md:justify-self-end reveal",
  photo: "w-52 h-[16.5rem] md:w-[16.5rem] md:h-[21rem] rounded-2xl object-cover border border-rule bg-band",

  // A single soft wash behind the photo. One decorative element, not three.
  glow: "pointer-events-none absolute -top-24 -right-32 w-[34rem] h-[34rem] rounded-full bg-accent-soft blur-3xl opacity-60",
};

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section id="home" className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />

      <div ref={revealRef} className={styles.inner}>
        <div>
          <p className={styles.eyebrow} data-reveal>
            Senior Software Engineer · Ottawa, Canada
          </p>

          <h1 className={styles.name} data-reveal>
            Malvi Bhatt
          </h1>

          <h2 className={styles.role} data-reveal>
            I make complex things feel simple.
          </h2>

          <p className={styles.bio} data-reveal>
            Ten years building for the web, from live depot maps for EV charging
            fleets to the kiosks that take your burger order.
          </p>

          <div className={styles.btnRow} data-reveal>
            <button className={styles.primaryBtn} onClick={() => setIsModalOpen(true)}>
              View résumé
            </button>
            <a href="#contact" className={styles.secondaryBtn}>
              Get in touch
            </a>
          </div>

          <ul className={styles.proofRow} data-reveal>
            {proofPoints.map((point) => (
              <li key={point} className={styles.proofItem}>
                <span className={styles.proofDot} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.photoWrap} data-reveal>
          <img
            src={profilePicture}
            alt="Malvi Bhatt"
            width={800}
            height={1018}
            fetchPriority="high"
            className={styles.photo}
          />
        </div>
      </div>

      <ResumeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}

export default Hero;
