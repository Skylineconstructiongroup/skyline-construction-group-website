import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getService, services, projects } from '@/lib/data';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { RevealText } from '@/components/ui/RevealText';
import { ServiceIcon } from '@/components/ui/Icons';

export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  return s ? { title: s.title, description: s.short } : { title: 'Niet gevonden' };
}

/** Loose slug → project category mapping for showing relevant work examples. */
const CATEGORY_FOR: Record<string, string> = {
  dakrenovatie: 'Dakrenovatie', 'platte-daken': 'Plat dak', gevelrenovatie: 'Gevelrenovatie',
  'lood-zinkwerk': 'Lood & Zink', dakisolatie: 'Isolatie',
};

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const cat = CATEGORY_FOR[service.slug];
  const examples = (cat ? projects.filter((p) => p.category === cat) : []);
  const relatedProjects = (examples.length ? examples : projects).slice(0, 2);

  return (
    <>
      <header className="relative flex min-h-[82svh] items-end overflow-hidden">
        <Image src={service.image} alt={service.title} fill priority sizes="100vw" className="scale-105 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/55 to-chalk/25" />
        <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-20" />
        <div className="container-x relative z-10 pb-16 pt-40">
          <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl glass text-chalk">
            <ServiceIcon slug={service.slug} width={28} height={28} />
          </div>
          <p className="eyebrow mb-5 text-mist">Dienst</p>
          <RevealText as="h1" text={service.title} className="max-w-4xl font-display text-display font-semibold" />
          <p className="mt-6 max-w-xl text-lg text-mist">{service.short}</p>
        </div>
      </header>

      <section className="container-x grid gap-16 py-28 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-xl leading-relaxed text-mist">{service.intro}</p>

          {service.process && (
            <div className="mt-16">
              <p className="eyebrow mb-8">Zo pakken wij het aan</p>
              <ol className="relative space-y-1 border-l border-concrete pl-0">
                {service.process.map((p, i) => (
                  <li key={p} className="group relative flex items-center gap-5 rounded-xl py-4 pl-6 pr-4 transition-colors duration-400 hover:bg-anthracite/60">
                    <span className="absolute -left-[9px] grid h-[18px] w-[18px] place-items-center rounded-full border border-concrete bg-void text-[10px] text-ember transition-colors group-hover:border-ember">●</span>
                    <span className="font-display text-3xl font-semibold text-chalk/20 transition-colors group-hover:text-chalk/40">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-mist">{p}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <aside className="h-max space-y-6 self-start rounded-[1.4rem] glass-light p-8 lg:sticky lg:top-28">
          <p className="eyebrow mb-2">Wat u krijgt</p>
          <ul className="space-y-4">
            {service.benefits.map((b) => (
              <li key={b} className="flex gap-3 text-mist">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ember/12 text-[11px] text-ember">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="divider-gradient" />
          <MagneticButton href="/contact" cursor="open" arrow>Vraag een offerte aan</MagneticButton>
        </aside>
      </section>

      {relatedProjects.length > 0 && (
        <section className="border-y border-concrete/60 bg-anthracite py-28">
          <div className="container-x">
            <p className="eyebrow mb-10">Voorbeelden uit de praktijk</p>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedProjects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-28">
        <p className="eyebrow mb-10">Andere diensten</p>
        <div className="grid gap-6 md:grid-cols-3">
          {others.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
        </div>
      </section>
    </>
  );
}
