import React, { useEffect, useRef } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Keep the decorative cursor off touch and reduced-motion devices.
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (event: MouseEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.classList.add('is-visible');
      const target = event.target instanceof Element ? event.target : null;
      cursor.classList.toggle('is-pointer', Boolean(target?.closest('a, button, input, textarea, select, [role="button"]')));
    };

    const handleMouseLeave = () => cursor.classList.remove('is-visible');

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} aria-hidden="true" className="custom-cursor">
      <div className="custom-cursor-dot" />
    </div>
  );
}

export default CustomCursor;
