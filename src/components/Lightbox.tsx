import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

export function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {direction === 'left'
        ? <polyline points="15 18 9 12 15 6" />
        : <polyline points="9 18 15 12 9 6" />}
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function Lightbox({ screenshots, startIndex, name, onClose }: {
  screenshots: string[];
  startIndex: number;
  name: string;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(startIndex);
  const hasMultiple = screenshots.length > 1;

  const prev = useCallback(() => setCurrent((c) => (c === 0 ? screenshots.length - 1 : c - 1)), [screenshots.length]);
  const next = useCallback(() => setCurrent((c) => (c === screenshots.length - 1 ? 0 : c + 1)), [screenshots.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-deep/92 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
        aria-label="Close"
      >
        <CloseIcon />
      </button>

      <div className="relative flex items-center justify-center max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
        {hasMultiple && (
          <button
            onClick={prev}
            className="absolute left-0 -translate-x-12 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
            aria-label="Previous"
          >
            <ChevronIcon direction="left" />
          </button>
        )}

        <img
          src={screenshots[current]}
          alt={`${name} screenshot ${current + 1}`}
          className="max-h-[85vh] max-w-full object-contain rounded-xl"
        />

        {hasMultiple && (
          <button
            onClick={next}
            className="absolute right-0 translate-x-12 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
            aria-label="Next"
          >
            <ChevronIcon direction="right" />
          </button>
        )}
      </div>

      {hasMultiple && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
              className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-white' : 'bg-white/30'}`}
            />
          ))}
        </div>
      )}
    </div>,
    document.body
  );
}
