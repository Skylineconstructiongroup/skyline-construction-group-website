import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Official Skyline Construction Group logo (stacked emblem).
 * Files live in /public: logo.png (dark, for light surfaces) and
 * logo-white.png (for dark surfaces). Intrinsic ratio ≈ 613×529.
 */
export function Logo({ variant = 'dark', className, priority = false }: { variant?: 'dark' | 'white'; className?: string; priority?: boolean }) {
  return (
    <Image
      src={variant === 'white' ? '/logo-white.png' : '/logo.png'}
      alt="Skyline Construction Group"
      width={613}
      height={529}
      priority={priority}
      className={cn('h-auto w-auto object-contain', className)}
    />
  );
}
