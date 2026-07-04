'use client';

import { useEffect, useRef, useState } from 'react';
import { lerp } from '@/lib/utils';

type Mode = 'default' | 'explore' | 'view' | 'drag' | 'watch' | 'contact' | 'open';

/** Context-aware custom cursor. Elements set mode via data-cursor. Hidden on touch. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('default');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) { setHidden(true); return; }
    const t = { x: innerWidth / 2, y: innerHeight / 2 };
    const r = { ...t };
    const onMove = (e: PointerEvent) => {
      t.x = e.clientX; t.y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
      const el = (e.target as HTMLElement)?.closest('[data-cursor]') as HTMLElement | null;
      setMode((el?.dataset.cursor as Mode) || 'default');
    };
    let raf = 0;
    const loop = () => {
      r.x = lerp(r.x, t.x, 0.18); r.y = lerp(r.y, t.y, 0.18);
      if (ring.current) ring.current.style.transform = `translate3d(${r.x}px,${r.y}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    addEventListener('pointermove', onMove);
    return () => { removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  if (hidden) return null;
  const labels: Record<Mode, string> = { default: '', explore: 'Ontdek', view: 'Bekijk', drag: 'Sleep', watch: 'Speel', contact: 'Contact', open: 'Open' };
  const label = labels[mode];
  const expanded = mode !== 'default';

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block" aria-hidden>
      <div ref={dot} className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-chalk mix-blend-difference transition-opacity" style={{ opacity: expanded ? 0 : 1 }} />
      <div
        ref={ring}
        className="absolute flex items-center justify-center rounded-full text-[0.58rem] uppercase tracking-[0.2em] transition-[width,height,background-color,color,border-color] duration-300 ease-silk"
        style={{
          width: expanded ? 76 : 32, height: expanded ? 76 : 32,
          marginLeft: expanded ? -38 : -16, marginTop: expanded ? -38 : -16,
          background: expanded ? 'rgba(22,23,26,0.95)' : 'transparent',
          border: expanded ? '1px solid transparent' : '1px solid rgba(22,23,26,0.35)',
          color: expanded ? '#F6F4F0' : 'transparent',
        }}
      >
        {label}
      </div>
    </div>
  );
}
