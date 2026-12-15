const styles = {
  footer: "bg-ink-deep border-t border-white/10 py-10 px-6",
  inner: "max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5",
  wordmark: "font-display text-lg text-white tracking-tight",
  iconLink: "text-white/40 hover:text-accent-light transition-colors duration-200",
  copyright: "text-white/35 text-[0.8rem]",
};

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <a href="#home" className={styles.wordmark}>Malvi Bhatt</a>

        <div className="flex items-center gap-5">
          <a
            href="https://linkedin.com/in/malvi-bhatt/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label="LinkedIn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.027-3.059-1.863-3.059-1.865 0-2.151 1.456-2.151 2.961v5.702h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.844-1.563 3.042 0 3.604 2.003 3.604 4.609v5.587z"/>
            </svg>
          </a>
          <a href="mailto:malvisbhatt@gmail.com" className={styles.iconLink} aria-label="Email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
        </div>

        <p className={styles.copyright}>© {new Date().getFullYear()} Malvi Bhatt</p>
      </div>
    </footer>
  );
}

export default Footer;
