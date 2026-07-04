import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { ProcessScroll } from '@/components/sections/ProcessScroll';
import { CTA } from '@/components/sections/CTA';

export const metadata: Metadata = { title: 'Werkwijze', description: 'In vier heldere stappen naar een zorgeloos dak: gratis dakcheck, offerte, uitvoering en oplevering met garantie.' };

export default function WerkwijzePage() {
  return (
    <>
      <PageHero eyebrow="Onze werkwijze" title="Transparant, van eerste inspectie tot garantie." intro="Geen verrassingen. U weet bij elke stap precies waar u aan toe bent." image="https://images.unsplash.com/photo-1541888915364-aaeed51d238b?auto=format&fit=crop&w=1920&q=80" />
      <ProcessScroll />
      <CTA />
    </>
  );
}
