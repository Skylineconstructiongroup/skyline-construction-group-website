'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { site } from '@/lib/site';

const SkylineScene = dynamic(() => import('@/components/three/SkylineScene').then((m) => m.SkylineScene), { ssr: false });

const line = { hidden: { y: '115%' }, show: { y: '0%' } };
const ROTATION = ['ZEKERHEID.', 'VAKWERK.', 'RUST.', 'WAARDE.'];

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % ROTATION.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-void mesh">
      {/* giant editorial ghost word */}
      <span aria-hidden className="pointer-events-none absolute -right-[3vw] top-[8vh] select-none font-display text-[26vw] font-bold leading-none text-outline opacity-70">SKYLINE</span>

      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-50" />
      <SkylineScene />
      {/* readability gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/45 to-void/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />

      {/* vertical side label */}
      <div className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 lg:block">
        <span className="eyebrow-plain text-fog/70">Est. Nieuwegein · NL</span>
      </div>

      <div className="container-x relative z-10 pt-24">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }} className="eyebrow mb-7">
          Dak- &amp; gevelrenovatie · Heel Nederland
        </motion.p>

        <h1 className="font-display font-semibold">
          <span className="reveal-mask block text-mega leading-[0.86]">
            <motion.span variants={line} initial="hidden" animate="show" transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}>WIJ</motion.span>
          </span>
          <span className="reveal-mask block text-mega leading-[0.86]">
            <motion.span variants={line} initial="hidden" animate="show" transition={{ delay: 0.52, duration: 1, ease: [0.22, 1, 0.36, 1] }}>BOUWEN</motion.span>
          </span>
          {/* rotating trust word */}
          <span className="reveal-mask block h-[0.9em] text-mega leading-[0.86]">
            <AnimatePresence mode="wait">
              <motion.span
                key={ROTATION[wordIndex]}
                className="inline-block bg-gradient-to-br from-chalk to-mist bg-clip-text text-transparent"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-110%' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {ROTATION[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1 }} className="mt-9 max-w-xl text-lg leading-relaxed text-mist">
          Uw dak weer 15+ jaar zorgeloos. Wij beschermen u tegen lekkages, energieverlies en onverwachte kosten — met vakwerk, heldere prijzen en schriftelijke garantie.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 1 }} className="mt-11 flex flex-wrap items-center gap-4">
          <MagneticButton href="/contact" cursor="open" arrow>Gratis dakcheck aanvragen</MagneticButton>
          <MagneticButton href="/diensten" variant="ghost" cursor="explore">Bekijk onze diensten</MagneticButton>
        </motion.div>

        {/* trust chips */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} className="mt-12 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-mist">
            <span className="text-ember">★★★★★</span> 4.9/5 · 500+ huiseigenaren
          </span>
          {site.badges.slice(0, 2).map((b) => (
            <span key={b} className="rounded-full glass-light px-4 py-2 text-sm text-mist">{b}</span>
          ))}
          <span className="rounded-full bg-chalk px-4 py-2 text-sm font-medium text-void">Deze maand 10% korting</span>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }} className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
        <span className="eyebrow-plain text-fog">Scroll</span>
        <div className="mx-auto mt-3 h-12 w-px overflow-hidden bg-chalk/15">
          <motion.div className="h-4 w-px bg-ember" animate={{ y: [0, 32, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
        </div>
      </motion.div>
    </section>
  );
}
