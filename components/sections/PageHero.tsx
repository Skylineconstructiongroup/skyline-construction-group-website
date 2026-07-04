import Image from 'next/image';
import { RevealText } from '@/components/ui/RevealText';
import { Parallax } from '@/components/ui/Parallax';

/** Reusable cinematic page header with an oversized parallax image and blueprint grid. */
export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image: string }) {
  return (
    <header className="relative flex min-h-[72vh] items-end overflow-hidden">
      <Parallax speed={0.16} className="absolute inset-0 h-[130%] -top-[15%]">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/20" />
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-25" />
      <div className="container-x relative z-10 pb-16 pt-40">
        <p className="eyebrow mb-6 text-mist">{eyebrow}</p>
        <RevealText as="h1" text={title} className="max-w-4xl font-display text-display font-semibold" />
        {intro && <p className="mt-7 max-w-2xl text-lg text-mist">{intro}</p>}
      </div>
    </header>
  );
}
