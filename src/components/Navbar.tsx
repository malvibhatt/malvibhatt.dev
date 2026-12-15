import { useEffect, useState } from 'react';

/* Labels are written for a reader who doesn't know the codebase.
   `href` values keep the existing section ids so no anchor breaks. */
const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Case Studies', href: '#features' },
  { label: 'Work', href: '#projects' },
];

const styles = {
  nav: "fixed top-0 left-0 w-full z-50 transition-all duration-300",
  navTop: "bg-transparent",
  navScrolled: "bg-paper/85 backdrop-blur-md border-b border-rule",
  inner: "max-w-5xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between",
  wordmark: "font-display text-xl text-ink tracking-tight hover:text-accent transition-colors duration-200",
  desktopList: "hidden md:flex items-center gap-9",
  link: "text-sm text-body hover:text-ink transition-colors duration-200",
  cta: "text-sm font-medium text-accent hover:text-accent-hover transition-colors duration-200",
  burger: "md:hidden w-10 h-10 -mr-2 flex flex-col items-center justify-center gap-[5px] group",
  burgerLine: "block w-5 h-px bg-ink transition-all duration-300 ease-soft",
  panel: "md:hidden overflow-hidden transition-all duration-300 ease-soft bg-paper/95 backdrop-blur-md border-b border-rule",
  panelList: "px-6 py-4 flex flex-col",
  panelLink: "py-3 text-base text-body hover:text-accent transition-colors border-b border-rule last:border-0",
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile panel once the viewport is wide enough to show the real nav.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled || menuOpen ? styles.navScrolled : styles.navTop}`}>
      <div className={styles.inner}>
        <a href="#home" className={styles.wordmark} onClick={() => setMenuOpen(false)}>
          Malvi Bhatt
        </a>

        <ul className={styles.desktopList}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={styles.link}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className={styles.cta}>Contact</a>
          </li>
        </ul>

        <button
          className={styles.burger}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className={`${styles.burgerLine} ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
          <span className={`${styles.burgerLine} ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`${styles.burgerLine} ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
        </button>
      </div>

      <div className={styles.panel} style={{ maxHeight: menuOpen ? '320px' : '0px' }}>
        <ul className={styles.panelList}>
          {[...navLinks, { label: 'Contact', href: '#contact' }].map((link) => (
            <li key={link.label}>
              <a href={link.href} className={styles.panelLink} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
