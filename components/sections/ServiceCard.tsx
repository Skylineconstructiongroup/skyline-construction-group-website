'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ServiceIcon } from '@/components/ui/Icons';
import type { Service } from '@/lib/types';

/**
 * Interactive service module — 3D tilt, cursor-tracked spotlight, an icon that
 * sits over the image, and the first benefits revealing on hover.
 */
export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    setT({ ry: (px - 0.5) * 7, rx: (0.5 - py) * 7, gx: px * 100, gy: py * 100 });
  };
  const reset = () => setT({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <motion.div initial={{ opacity: 0, y: 44 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.75, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}>
      <Link href={`/diensten/${service.slug}`} data-cursor="open">
        <div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={reset}
          className="group relative h-full overflow-hidden rounded-[1.4rem] border border-concrete/60 bg-steel shadow-soft transition-[transform,box-shadow] duration-400 ease-silk will-change-transform hover:shadow-luxe"
          style={{ transform: `perspective(1000px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)` }}
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image src={service.image} alt={service.title} fill sizes="(max-width:768px) 100vw, 33vw" className="scale-105 object-cover opacity-75 transition-all duration-[1.3s] ease-silk group-hover:scale-110 group-hover:opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-t from-steel via-steel/45 to-transparent" />
            {/* cursor spotlight */}
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(320px circle at ${t.gx}% ${t.gy}%, rgba(255,255,255,0.55), transparent 60%)` }} />
            {/* icon badge */}
            <div className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-xl glass text-chalk transition-transform duration-500 ease-elastic group-hover:-translate-y-1 group-hover:scale-105">
              <ServiceIcon slug={service.slug} width={24} height={24} />
            </div>
            <span className="absolute right-5 top-5 font-display text-sm text-chalk/50">/{String(index + 1).padStart(2, '0')}</span>
          </div>

          <div className="p-6">
            <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm text-fog">{service.short}</p>

            {/* benefits reveal on hover (grid-rows trick — no layout shift) */}
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-silk group-hover:grid-rows-[1fr]">
              <ul className="overflow-hidden">
                {service.benefits.slice(0, 2).map((b) => (
                  <li key={b} className="mt-3 flex items-center gap-2 text-sm text-mist first:mt-4"><span className="text-ember">◆</span>{b}</li>
                ))}
              </ul>
            </div>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-chalk">
              Meer over deze dienst <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
