import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Vacatures', description: 'Werken bij Skyline Construction Group. Wij zoeken VCA-gecertificeerde dakdekkers en vakmensen.' };

const jobs = [
  { title: 'Allround dakdekker', type: 'Fulltime · Nieuwegein e.o.', body: 'Ervaring met hellende en platte daken (EPDM/bitumen). VCA een pré.' },
  { title: 'Gevel- & voegspecialist', type: 'Fulltime · Regio Utrecht', body: 'Vakmanschap in voegwerk en gevelbekleding. Oog voor detail.' },
  { title: 'Leerling dakdekker', type: 'Fulltime · Opleiding', body: 'Geen ervaring nodig — leer het vak van ervaren vakmensen.' },
];

const perks = ['Marktconform salaris', 'Modern gereedschap & materiaal', 'Ruimte om te groeien', 'Hecht, ervaren team'];

export default function VacaturesPage() {
  return (
    <>
      <PageHero eyebrow="Werken bij Skyline" title="Bouw mee aan zekerheid." intro="Wij groeien en zoeken vakmensen die trots zijn op hun werk." image="https://images.unsplash.com/photo-1541888915364-aaeed51d238b?auto=format&fit=crop&w=1920&q=80" />
      <section className="container-x py-28">
        <div className="grid gap-6 md:grid-cols-3">
          {jobs.map((j, i) => (
            <div key={j.title} className="card hover-lift group flex flex-col p-8">
              <span className="font-display text-3xl font-semibold text-chalk/15 transition-colors group-hover:text-ember">0{i + 1}</span>
              <h3 className="mt-4 font-display text-2xl font-semibold">{j.title}</h3>
              <p className="mt-2 text-sm text-ember">{j.type}</p>
              <p className="mt-4 flex-1 text-sm text-fog">{j.body}</p>
              <a href={`mailto:${site.email}?subject=Sollicitatie ${encodeURIComponent(j.title)}`} data-cursor="contact" className="mt-6 inline-flex items-center gap-1.5 text-sm text-chalk link-underline">Solliciteer <span className="transition-transform duration-300 group-hover:translate-x-1">→</span></a>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-[1.4rem] glass p-8 md:flex-row md:items-center">
          <div>
            <p className="eyebrow mb-4">Wat wij bieden</p>
            <ul className="flex flex-wrap gap-2">
              {perks.map((p) => <li key={p} className="rounded-full border border-concrete px-3.5 py-1.5 text-sm text-mist">{p}</li>)}
            </ul>
          </div>
          <MagneticButton href={`mailto:${site.email}`} cursor="contact" arrow>Open sollicitatie</MagneticButton>
        </div>
      </section>
    </>
  );
}
