import { useEffect, useRef } from 'react';

/**
 * Reveals a section's children on scroll.
 *
 * Attach the returned ref to a container, then mark the pieces you want
 * animated with `data-reveal` and the `reveal` class. When the container
 * enters the viewport its marked children fade up in sequence.
 *
 * Respects prefers-reduced-motion by revealing everything immediately.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(stagger = 90) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (items.length === 0) return;

    const show = (el: HTMLElement, delay: number) => {
      el.style.transitionDelay = `${delay}ms`;
      el.classList.add('reveal-in');
    };

    // Show everything immediately when animating is unwanted or impossible,
    // so content can never get stranded at opacity 0.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => show(el, 0));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          items.forEach((el, i) => show(el, i * stagger));
          observer.disconnect();
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [stagger]);

  return ref;
}
