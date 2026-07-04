'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Editorial project gallery. Images stagger in on scroll; an offset column
 * rhythm (every 2nd image nudged down) gives the grid a magazine cadence.
 */
export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {images.map((src, i) => (
        <motion.figure
          key={src + i}
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-12%' }}
          transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={cn('group relative aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-concrete/60 shadow-soft', i % 2 === 1 && 'sm:mt-14')}
        >
          <Image src={src} alt={`${title} — beeld ${i + 1}`} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-105" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chalk/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </motion.figure>
      ))}
    </div>
  );
}
