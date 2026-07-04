'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type Props = {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  /** 'word' (default) masked line-rise, or 'blur' word blur-up for softer editorial reveals. */
  variant?: 'word' | 'blur';
  stagger?: number;
};

/** Word-by-word reveal for cinematic headlines. Two flavours: masked line-rise or blur-up. */
export function RevealText({ text, className, delay = 0, as = 'h2', variant = 'word', stagger = 0.05 }: Props) {
  const Tag = motion[as];
  const words = text.split(' ');

  if (variant === 'blur') {
    return (
      <Tag
        className={cn('flex flex-wrap', className)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-12%' }}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="mr-[0.25em] inline-block will-change-[transform,filter]"
            variants={{ hidden: { y: '0.5em', opacity: 0, filter: 'blur(10px)' }, show: { y: 0, opacity: 1, filter: 'blur(0px)' } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag
      className={cn('flex flex-wrap', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-10%' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="reveal-mask mr-[0.25em]">
          <motion.span variants={{ hidden: { y: '110%' }, show: { y: '0%' } }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
        </span>
      ))}
    </Tag>
  );
}
