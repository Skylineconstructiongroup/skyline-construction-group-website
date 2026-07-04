import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/lib/data';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { ProjectGallery } from '@/components/sections/ProjectGallery';
import { RevealText } from '@/components/ui/RevealText';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  return p ? { title: p.title, description: p.summary } : { title: 'Niet gevonden' };
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const meta = [
    { k: 'Categorie', v: project.category },
    { k: 'Locatie', v: project.location },
    { k: 'Jaar', v: project.year },
    { k: 'Doorlooptijd', v: project.duration },
  ];

  return (
    <>
      {/* Cinematic fullscreen hero */}
      <header className="relative flex min-h-[92svh] items-end overflow-hidden">
        <Image src={project.cover} alt={project.title} fill priority sizes="100vw" className="scale-105 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/45 to-chalk/25" />
        <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-20" />
        <div className="container-x relative z-10 pb-16 pt-40">
          <p className="eyebrow mb-5 text-mist">{project.category} · {project.location} · {project.year}</p>
          <RevealText as="h1" text={project.title} className="max-w-5xl font-display text-display font-semibold" />
          {/* meta chips */}
          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-concrete/60 bg-concrete/50 sm:grid-cols-4">
            {meta.map((m) => (
              <div key={m.k} className="bg-void/80 p-5 backdrop-blur-sm">
                <p className="eyebrow-plain text-fog">{m.k}</p>
                <p className="mt-2 font-display text-lg font-semibold text-chalk">{m.v}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="container-x grid gap-16 py-28 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="max-w-2xl font-display text-title font-medium text-chalk">{project.summary}</p>
          <div className="mt-12">
            <p className="eyebrow mb-4">Resultaat</p>
            <p className="max-w-xl text-lg leading-relaxed text-mist">{project.result}</p>
          </div>
        </div>
        <aside className="h-max space-y-6 self-start rounded-[1.4rem] glass-light p-8 lg:sticky lg:top-28">
          <div>
            <p className="eyebrow mb-4">Werkzaamheden</p>
            <ul className="space-y-3">{project.scope.map((s) => <li key={s} className="flex gap-3 text-mist"><span className="mt-1 text-ember">◆</span>{s}</li>)}</ul>
          </div>
          <div className="divider-gradient" />
          <p className="text-sm text-fog">Zelfde uitgangspunt bij uw woning? Wij starten met een gratis dakcheck en heldere offerte.</p>
          <MagneticButton href="/contact" cursor="open" arrow>Vraag offerte aan</MagneticButton>
        </aside>
      </section>

      {/* editorial gallery */}
      {project.gallery.length > 1 && (
        <section className="container-x pb-24">
          <p className="eyebrow mb-8">Beeld uit het project</p>
          <ProjectGallery images={project.gallery} title={project.title} />
        </section>
      )}

      <section className="container-x pb-28">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-4">Voor &amp; na</p>
            <h2 className="font-display text-title font-semibold">Sleep om het verschil te zien.</h2>
          </div>
        </div>
        <BeforeAfter before={project.gallery[0]} after={project.gallery[project.gallery.length - 1]} />
      </section>

      <section className="container-x pb-32">
        <p className="eyebrow mb-10">Meer projecten</p>
        <div className="grid gap-6 md:grid-cols-3">{related.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}</div>
      </section>
    </>
  );
}
