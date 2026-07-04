import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { Signals } from '@/components/sections/Signals';
import { ServicesShowcase } from '@/components/sections/ServicesShowcase';
import { SubsidyBanner } from '@/components/sections/SubsidyBanner';
import { ProcessScroll } from '@/components/sections/ProcessScroll';
import { ProjectsPreview } from '@/components/sections/ProjectsPreview';
import { Pillars } from '@/components/sections/Pillars';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTA } from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Signals />
      <ServicesShowcase />
      <SubsidyBanner />
      <ProcessScroll />
      <ProjectsPreview />
      <Pillars />
      <Testimonials />
      <CTA />
    </>
  );
}
