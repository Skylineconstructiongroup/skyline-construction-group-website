'use client';

import { motion } from 'framer-motion';
import { RevealText } from '@/components/ui/RevealText';
import { pillars } from '@/lib/data';

export function Pillars() {
  return (
    <section className="border-t border-concrete/60 bg-anthracite py-32">
      <div className="container-x">
        <div className="mb-16 max-w-2xl">
          <p className="eyebrow mb-5">Waarom Skyline</p>
          <RevealText as="h2" text="Geen verrassingen. Geen verborgen kosten." className="font-display text-hero font-semibold" />
        </div>
        <div className="grid gap-px overflow-hidden rounded-[1.4rem] border border-concrete/60 bg-concrete/60 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden bg-steel p-8 transition-colors duration-500 hover:bg-void"
            >
              <span className="font-display text-4xl font-semibold text-chalk/15 transition-colors duration-500 group-hover:text-ember">0{i + 1}</span>
              <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{p.body}</p>
              <span className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-ember transition-transform duration-500 ease-silk group-hover:scale-x-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
