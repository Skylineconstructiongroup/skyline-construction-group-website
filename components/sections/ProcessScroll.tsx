'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const STEPS = [
  { k: '01', title: 'Gratis dakcheck', body: 'Een ervaren inspecteur beoordeelt uw dak grondig. U ontvangt een helder rapport met foto’s en eerlijk advies — zonder verplichtingen.' },
  { k: '02', title: 'Heldere offerte', body: 'Een transparante offerte met vaste prijzen. Geen kleine lettertjes, geen verrassingen achteraf.' },
  { k: '03', title: 'Vakkundige uitvoering', body: 'Onze VCA-gecertificeerde vakmensen voeren het werk veilig en netjes uit, met hoogwaardige materialen van topmerken.' },
  { k: '04', title: 'Oplevering & garantie', body: 'Wij leveren op en u ontvangt schriftelijke garantie op materiaal én arbeid. Uw zekerheid voor de lange termijn.' },
];

/** Pinned horizontal storytelling of the working process — signature scroll moment. */
export function ProcessScroll() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!wrap.current || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const len = track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: -len, ease: 'none',
        scrollTrigger: {
          trigger: wrap.current, start: 'top top', end: () => `+=${len}`,
          pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate: (self) => { if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`; },
        },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} className="relative overflow-hidden border-y border-concrete/60 bg-void">
      <div ref={track} className="flex h-[100svh] w-max">
        <div className="relative flex h-full w-screen shrink-0 flex-col justify-center px-[8vw]">
          <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />
          <p className="eyebrow relative">Onze werkwijze</p>
          <h2 className="relative mt-6 max-w-2xl font-display text-hero font-semibold">In vier stappen naar een zorgeloos dak.</h2>
          <p className="relative mt-6 flex items-center gap-3 text-fog">Scroll horizontaal <span className="inline-block h-px w-16 bg-ember/60" /> →</p>
        </div>
        {STEPS.map((s, i) => (
          <article key={s.k} className="relative flex h-full w-screen shrink-0 items-center border-l border-concrete/50 px-[8vw] md:w-[70vw]">
            <div className="max-w-lg">
              <span className="font-display text-[11rem] font-bold leading-none text-outline">{s.k}</span>
              <h3 className="mt-4 font-display text-4xl font-semibold text-chalk md:text-6xl">{s.title}</h3>
              <p className="mt-6 text-lg leading-relaxed text-mist">{s.body}</p>
              <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-fog">
                <span className="text-ember">Stap {i + 1}</span> / {STEPS.length}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* scroll progress bar */}
      <div className="absolute inset-x-[8vw] bottom-10 h-px bg-concrete">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-chalk" />
      </div>
    </section>
  );
}
