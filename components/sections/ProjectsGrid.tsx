'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { projects, projectCategories } from '@/lib/data';
import { cn } from '@/lib/utils';

export function ProjectsGrid() {
  const [active, setActive] = useState('Alles');
  const chips = ['Alles', ...projectCategories];
  const counts = useMemo(() => {
    const m: Record<string, number> = { Alles: projects.length };
    projectCategories.forEach((c) => { m[c] = projects.filter((p) => p.category === c).length; });
    return m;
  }, []);
  const filtered = useMemo(() => (active === 'Alles' ? projects : projects.filter((p) => p.category === active)), [active]);

  return (
    <div>
      <div className="mb-12 flex flex-wrap items-center gap-2.5">
        {chips.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            data-cursor="explore"
            className={cn('relative rounded-full border px-5 py-2.5 text-sm transition-colors duration-400', active === c ? 'border-transparent text-void' : 'border-concrete text-fog hover:border-fog hover:text-chalk')}
          >
            {active === c && <motion.span layoutId="pchip" className="absolute inset-0 rounded-full bg-chalk shadow-float" transition={{ type: 'spring', stiffness: 320, damping: 32 }} />}
            <span className="relative z-10 inline-flex items-center gap-2">
              {c}
              <span className={cn('text-xs', active === c ? 'text-void/60' : 'text-fog/60')}>{counts[c]}</span>
            </span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} featured={active === 'Alles' && i === 0} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
