'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

/** Draggable before/after comparison slider. */
export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const move = (clientX: number) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div ref={ref} data-cursor="drag" className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-concrete/60"
      onPointerMove={(e) => e.buttons === 1 && move(e.clientX)} onPointerDown={(e) => move(e.clientX)}>
      <Image src={after} alt="Na" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <Image src={before} alt="Voor" fill sizes="100vw" className="object-cover" style={{ maxWidth: 'none', width: ref.current?.offsetWidth }} />
        <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs">Voor</span>
      </div>
      <span className="absolute right-4 top-4 rounded-full glass px-3 py-1 text-xs">Na</span>
      <div className="absolute inset-y-0 w-0.5 bg-copper" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-copper text-void text-xs">↔</div>
      </div>
    </div>
  );
}
