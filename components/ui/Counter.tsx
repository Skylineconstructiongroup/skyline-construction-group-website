'use client';

import { useEffect, useRef, useState } from 'react';

/** Counts up to a target when scrolled into view. Falls back to the label for non-numeric values. */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value.replace(/[0-9]/g, '0'));
  useEffect(() => {
    const num = parseFloat(value.replace(',', '.'));
    if (isNaN(num)) { setDisplay(value); return; }
    const suffix = value.replace(/[0-9.,]/g, '');
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1400;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const v = num * eased;
        setDisplay((Number.isInteger(num) ? Math.round(v).toString() : v.toFixed(1)) + suffix);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref} className={className}>{display}</span>;
}
