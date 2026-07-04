import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { CTA } from '@/components/sections/CTA';
import { services } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Diensten | Dakrenovatie, Isolatie & Gevelrenovatie',
  description: 'Dakrenovatie, dakisolatie met ISDE-subsidie, gevelrenovatie en gratis dakcheck. Vakwerk met schriftelijke garantie — vraag een vrijblijvende offerte aan.',
};

export default function DienstenPage() {
  return (
    <>
      <PageHero eyebrow="Wat wij voor u doen" title="Elke dienst, dezelfde belofte." intro="Vakwerk, heldere prijzen en schriftelijke garantie op materiaal én arbeid." image="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1920&q=80" />
      <section className="container-x py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
        </div>
      </section>
      <CTA />
    </>
  );
}
