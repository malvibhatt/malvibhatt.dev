import resumePdf from '../assets/Malvi Bhatt- Senior Software Engineer.pdf';

type ResumeModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const styles = {
  backdrop: "fixed inset-0 bg-ink-deep/50 backdrop-blur-sm z-50 flex items-center justify-center p-4",
  modal: "bg-surface border border-rule rounded-2xl shadow-xl shadow-ink/5 w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden",
  header: "flex items-center justify-between gap-4 px-6 py-4 border-b border-rule",
  title: "font-display text-lg text-ink tracking-tight",
  downloadBtn: "bg-accent text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-accent-hover transition-colors duration-200",
  closeBtn: "text-muted hover:text-ink transition-colors duration-200 text-2xl leading-none w-8 h-8 flex items-center justify-center",
  viewer: "flex-1 overflow-hidden bg-band",
};

function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>
            Malvi Bhatt · Résumé
          </h2>
          <div className="flex items-center gap-3">
            <a href={resumePdf} download="Malvi Bhatt.pdf" className={styles.downloadBtn}>
              Download
            </a>
            <button onClick={onClose} className={styles.closeBtn} aria-label="Close modal">
              &times;
            </button>
          </div>
        </div>

        {/* PDF viewer */}
        <div className={styles.viewer}>
          <iframe
            src={resumePdf}
            title="Malvi Bhatt Resume"
            className="w-full h-full"
          />
        </div>

      </div>
    </div>
  );
}

export default ResumeModal;
