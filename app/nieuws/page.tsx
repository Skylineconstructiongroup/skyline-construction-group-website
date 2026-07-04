import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';

export const metadata: Metadata = { title: 'Nieuws & advies', description: 'Tips en updates over dakonderhoud, isolatie en subsidies.' };

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=80`;

const articles = [
  { title: 'ISDE-subsidie 2026: tot €3.250 op dakisolatie', tag: 'Subsidie', date: 'Jan 2026', body: 'Wat u dit jaar kunt terugkrijgen op isolatie — en hoe wij de aanvraag voor u regelen.', image: img('1607400201889-565b1ee75f8e') },
  { title: 'EPDM of bitumen? De keuze voor uw platte dak', tag: 'Advies', date: 'Dec 2025', body: 'De verschillen, levensduur en kosten van de twee meest gebruikte systemen.', image: img('1722619734320-9daad59bac19') },
  { title: '5 signalen dat uw dak toe is aan onderhoud', tag: 'Onderhoud', date: 'Nov 2025', body: 'Herken de vroege waarschuwingen voordat een kleine reparatie een grote kostenpost wordt.', image: img('1768753517189-2dc2ae6cd3ba') },
];

export default function NieuwsPage() {
  return (
    <>
      <PageHero eyebrow="Nieuws & advies" title="Kennis die uw dak beschermt." image="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1920&q=80" />
      <section className="container-x py-28">
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((a) => (
            <article key={a.title} data-cursor="view" className="group flex flex-col overflow-hidden rounded-[1.4rem] border border-concrete/60 bg-steel shadow-soft transition-shadow duration-500 hover:shadow-luxe">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={a.image} alt={a.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.3s] ease-silk group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-chalk/40 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs font-medium text-chalk">{a.tag}</span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <span className="text-xs text-fog">{a.date}</span>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{a.title}</h3>
                <p className="mt-3 flex-1 text-sm text-fog">{a.body}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-chalk">Lees meer <span className="transition-transform duration-300 group-hover:translate-x-1">→</span></span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
