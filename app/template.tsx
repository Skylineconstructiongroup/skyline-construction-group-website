'use client';

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

/**
 * Cinematic page transition. Next.js remounts this template on every route
 * change, so keying the motion element on the pathname triggers a fresh
 * enter animation: a soft rise + fade of the content while a thin architectural
 * wipe sweeps up. GPU-only transforms; disabled under reduced-motion via CSS.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: 'transform, opacity' }}
      >
        {children}
      </motion.div>

      {/* wipe overlay — sweeps up and away on enter */}
      <motion.div
        key={`wipe-${pathname}`}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[950] origin-bottom bg-void"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
      />
    </>
  );
}
