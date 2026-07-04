'use client';

import { motion } from 'framer-motion';
import { Counter } from '@/components/ui/Counter';
import { site } from '@/lib/site';

/** Oversized numbers that rise into view, split by hairline dividers. */
export function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-concrete/60 bg-anthracite py-24">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />
      <div className="container-x relative grid grid-cols-2 gap-y-12 md:grid-cols-4 md:gap-y-0">
        {site.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative px-4 text-center md:border-l md:border-concrete/70 md:first:border-l-0"
          >
            <p className="font-display text-5xl font-semibold text-chalk md:text-7xl"><Counter value={s.value} /></p>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-fog">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
