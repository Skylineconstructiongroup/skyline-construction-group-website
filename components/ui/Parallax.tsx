'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Scroll-linked parallax wrapper. `speed` is the fraction of the viewport the
 * child drifts across its scroll pass (positive = slower/upward drift).
 * Transform-only so it stays on the compositor; no-ops under reduced motion.
 */
export function Parallax({
  children, speed = 0.15, className,
}: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${-speed * 100}%`]);

  return (
    <div ref={ref} className={cn('relative', className)}>
      <motion.div style={reduce ? undefined : { y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
