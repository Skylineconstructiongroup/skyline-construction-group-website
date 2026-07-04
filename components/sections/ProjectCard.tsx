'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Project } from '@/lib/types';

/**
 * Editorial project tile. Cover scales on hover while a glass preview panel with
 * the summary + scope tags rises from the bottom. `featured` renders a wide
 * hero-scale variant for the first item in a grid.
 */
export function ProjectCard({ project, index = 0, featured = false }: { project: Project; index?: number; featured?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0 });
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    setT({ ry: ((e.clientX - r.left) / r.width - 0.5) * 5, rx: (0.5 - (e.clientY - r.top) / r.height) * 5 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cn(featured && 'md:col-span-2')}
    >
      <Link href={`/projecten/${project.slug}`} data-cursor="view">
        <div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={() => setT({ rx: 0, ry: 0 })}
          className="group relative overflow-hidden rounded-[1.5rem] border border-concrete/60 bg-steel shadow-soft transition-[transform,box-shadow] duration-500 ease-silk will-change-transform hover:shadow-luxe"
          style={{ transform: `perspective(1200px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)` }}
        >
          <div className={cn('relative overflow-hidden', featured ? 'aspect-[16/9]' : 'aspect-[4/3]')}>
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes={featured ? '(max-width:768px) 100vw, 66vw' : '(max-width:768px) 100vw, 50vw'}
              className="scale-105 object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-chalk/85 via-chalk/10 to-transparent" />

            {/* top row: category + index */}
            <div className="absolute inset-x-5 top-5 flex items-center justify-between">
              <span className="rounded-full glass px-3.5 py-1.5 text-xs font-medium text-chalk">{project.category}</span>
              <span className="font-display text-sm text-void/70">/{String(index + 1).padStart(2, '0')}</span>
            </div>

            {/* base title always visible on the image */}
            <div className="absolute inset-x-6 bottom-6 text-void">
              <h3 className={cn('font-display font-semibold', featured ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl')}>{project.title}</h3>
              <p className="mt-1 text-sm text-void/80">{project.location} · {project.year}</p>
            </div>

            {/* hover preview panel */}
            <div className="absolute inset-x-4 bottom-4 translate-y-[130%] rounded-2xl glass p-5 opacity-0 transition-all duration-500 ease-silk group-hover:translate-y-0 group-hover:opacity-100">
              <p className="text-sm leading-relaxed text-mist">{project.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {project.scope.slice(0, 3).map((s) => (
                  <span key={s} className="rounded-full bg-chalk/5 px-3 py-1 text-xs text-fog">{s}</span>
                ))}
                <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-chalk">Bekijk project <span className="transition-transform duration-300 group-hover:translate-x-1">→</span></span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
