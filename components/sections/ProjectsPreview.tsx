import { ProjectCard } from '@/components/sections/ProjectCard';
import { RevealText } from '@/components/ui/RevealText';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { projects } from '@/lib/data';

export function ProjectsPreview() {
  return (
    <section className="container-x py-32">
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-5">Recent werk</p>
          <RevealText as="h2" text="Projecten die voor zich spreken." className="max-w-2xl font-display text-hero font-semibold" />
        </div>
        <MagneticButton href="/projecten" variant="ghost" cursor="explore" arrow>Alle projecten</MagneticButton>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.slice(0, 5).map((p, i) => <ProjectCard key={p.slug} project={p} index={i} featured={i === 0} />)}
      </div>
    </section>
  );
}
