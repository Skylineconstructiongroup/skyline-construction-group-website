'use client';

import { useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode; href?: string; onClick?: () => void; className?: string;
  variant?: 'solid' | 'ghost' | 'sky'; strength?: number; cursor?: string;
  arrow?: boolean; target?: string; rel?: string;
};

/**
 * Magnetic CTA that leans toward the cursor with a soft spring, plus a fill-sweep
 * hover (the label lifts to the inverted colour as a panel wipes in from the bottom).
 * Renders <a> or <button>. The inner content is wrapped so transforms never fight
 * the magnetic translate on the root.
 */
export function MagneticButton({
  children, href, onClick, className, variant = 'solid', strength = 0.4, cursor = 'open',
  arrow = false, target, rel,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * strength}px, ${(e.clientY - (r.top + r.height / 2)) * strength}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = 'translate(0,0)'; };

  const cls = cn(
    'group/mag relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.14em] transition-[color,border-color,box-shadow] duration-500 ease-silk will-change-transform',
    variant === 'solid' && 'bg-copper text-void shadow-float hover:shadow-luxe',
    variant === 'sky' && 'bg-sky text-void shadow-float hover:shadow-luxe',
    variant === 'ghost' && 'border border-chalk/25 text-chalk hover:border-chalk',
    className,
  );

  // fill panel: for solid/sky it lightens; for ghost it fills with chalk and flips text
  const fill = cn(
    'absolute inset-0 z-0 translate-y-full rounded-full transition-transform duration-500 ease-silk group-hover/mag:translate-y-0',
    variant === 'ghost' ? 'bg-chalk' : 'bg-white/18',
  );

  const inner = (
    <>
      <span className={fill} aria-hidden />
      <span className={cn('relative z-10 inline-flex items-center gap-2 transition-colors duration-500', variant === 'ghost' && 'group-hover/mag:text-void')}>
        {children}
        {arrow && (
          <span className="relative inline-block h-[1em] w-[1.1em] overflow-hidden">
            <span className="absolute inset-0 flex items-center transition-transform duration-500 ease-silk group-hover/mag:translate-x-[130%]">→</span>
            <span className="absolute inset-0 flex -translate-x-[130%] items-center transition-transform duration-500 ease-silk group-hover/mag:translate-x-0">→</span>
          </span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} data-cursor={cursor} onMouseMove={onMove} onMouseLeave={reset} ref={ref as never} className={cls}>{inner}</Link>
    );
  }
  return (
    <motion.button ref={ref as never} data-cursor={cursor} onMouseMove={onMove} onMouseLeave={reset} onClick={onClick} whileTap={{ scale: 0.96 }} className={cls}>{inner}</motion.button>
  );
}
