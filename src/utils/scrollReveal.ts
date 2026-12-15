// Reusable scroll‑reveal utility using IntersectionObserver
// ----------------------------------------------------------
// Usage example (in a component):
//   import { useScrollReveal } from '@/utils/scrollReveal';
//   const ref = useRef<HTMLDivElement>(null);
//   useScrollReveal(ref, { stagger: true, delayIndex: index });
//   <div ref={ref} className="animate-fade-up">Content</div>

import { useEffect } from 'react';

type RevealOptions = {
  /** Add a small delay based on element index for staggered reveals */
  stagger?: boolean;
  /** Index used when stagger is true – will be multiplied by the CSS var --anim-stagger */
  delayIndex?: number;
  /** Root margin for the observer – default triggers when element is roughly 20px into view */
  rootMargin?: string;
};

/**
 * Hook that adds the `is-visible` class to the target element once it enters the viewport.
 * It respects `prefers-reduced-motion` – if the user prefers reduced motion, the element
 * becomes visible immediately without waiting for the observer.
 */
export function useScrollReveal(
  elementRef: React.RefObject<HTMLElement>,
  { stagger = false, delayIndex = 0, rootMargin = '0px 0px -20px 0px' }: RevealOptions = {}
) {
  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    // If user prefers reduced motion, show element instantly
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      node.classList.add('is-visible');
      return;
    }

    // Apply optional stagger delay via inline style (fallback for browsers that ignore CSS var on transition delay)
    if (stagger && delayIndex) {
      const delay = getComputedStyle(document.documentElement)
        .getPropertyValue('--anim-stagger')
        .trim() || '100ms';
      const ms = parseFloat(delay);
      const unit = delay.replace(/[0-9.]/g, '');
      node.style.transitionDelay = `${ms * delayIndex}${unit}`;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { root: null, rootMargin, threshold: 0.1 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [elementRef, stagger, delayIndex, rootMargin]);
}

