import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { ProjectsGrid } from '@/components/sections/ProjectsGrid';
import { CTA } from '@/components/sections/CTA';

export const metadata: Metadata = { title: 'Projecten', description: 'Recent uitgevoerde dak- en gevelrenovaties door heel Nederland.' };

export default function ProjectenPage() {
  return (
    <>
      <PageHero eyebrow="Recent werk" title="Projecten die voor zich spreken." intro="Een selectie van recent uitgevoerd werk door heel Nederland. Filter op type." image="https://images.unsplash.com/photo-1763665814538-8ba04597286c?auto=format&fit=crop&w=1920&q=80" />
      <section className="container-x py-24"><ProjectsGrid /></section>
      <CTA />
    </>
  );
}
