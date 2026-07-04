'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { RevealText } from '@/components/ui/RevealText';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Parallax } from '@/components/ui/Parallax';
import { signals } from '@/lib/data';

/** "Herkent u dit?" — warning signals with parallax imagery. */
export function Signals() {
  return (
    <section className="container-x py-32">
      <div className="mb-16 max-w-2xl">
        <p className="eyebrow mb-5">Herkent u dit bij uw woning?</p>
        <RevealText as="h2" text="Kleine signalen, grote kosten." className="font-display text-hero font-semibold" />
        <p className="mt-6 text-lg text-mist">Deze signalen lijken klein, maar kosten u duizenden euro's als u te lang wacht.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {signals.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            data-cursor="view"
            className="group overflow-hidden rounded-[1.4rem] border border-concrete/60 bg-steel shadow-soft transition-shadow duration-500 hover:shadow-luxe"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Parallax speed={0.12} className="absolute inset-0 h-[120%] -top-[10%]">
                <Image src={s.img} alt={s.title} fill sizes="33vw" className="object-cover opacity-85 transition-transform duration-[1.4s] ease-silk group-hover:scale-110 group-hover:opacity-100" />
              </Parallax>
              <div className="absolute inset-0 bg-gradient-to-t from-steel via-steel/10 to-transparent" />
              <span className="absolute left-5 top-5 grid h-9 w-9 place-items-center rounded-full glass text-xs font-semibold text-chalk">0{i + 1}</span>
              <h3 className="absolute bottom-4 left-5 font-display text-2xl font-semibold text-chalk">{s.title}</h3>
            </div>
            <p className="p-6 text-sm leading-relaxed text-fog">{s.body}</p>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start gap-6 rounded-[1.4rem] glass p-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-mist"><span className="font-medium text-chalk">Wist u dat?</span> Uitgesteld dakonderhoud kost gemiddeld 3× zoveel als tijdig ingrijpen. Bij ernstige lekkage kan de schade oplopen tot €10.000+.</p>
        <MagneticButton href="/contact" cursor="open" arrow>Plan uw gratis dakinspectie</MagneticButton>
      </div>
    </section>
  );
}
