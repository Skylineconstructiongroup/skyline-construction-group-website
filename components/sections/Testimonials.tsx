'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials } from '@/lib/data';

const initials = (name: string) => name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % testimonials.length), 6500);
    return () => clearInterval(id);
  }, []);
  const t = testimonials[i];
  return (
    <section className="relative overflow-hidden py-32">
      <div className="pointer-events-none absolute inset-0 mesh opacity-70" />
      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow-plain mb-6 text-fog">Beoordeeld met 4.9 / 5 sterren</p>
          <div className="mb-10 flex justify-center gap-1.5 text-ember text-lg">{'★★★★★'.split('').map((s, k) => <span key={k}>{s}</span>)}</div>

          <div className="relative min-h-[240px]">
            {/* oversized quotation mark */}
            <span aria-hidden className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 font-display text-[12rem] leading-none text-chalk/[0.05]">”</span>
            <AnimatePresence mode="wait">
              <motion.blockquote key={i} initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="relative">
                <p className="font-display text-2xl font-medium leading-snug text-chalk md:text-[2.1rem]">“{t.quote}”</p>
                <footer className="mt-9 flex items-center justify-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-chalk text-sm font-semibold text-void">{initials(t.name)}</span>
                  <span className="text-left text-sm"><span className="block font-medium text-chalk">{t.name}</span><span className="text-fog">{t.city}</span></span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex justify-center gap-2">
            {testimonials.map((_, k) => (
              <button key={k} onClick={() => setI(k)} data-cursor="explore" aria-label={`Review ${k + 1}`} className={`h-1.5 rounded-full transition-all duration-400 ${k === i ? 'w-9 bg-chalk' : 'w-1.5 bg-concrete hover:bg-fog'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
