import { ServiceCard } from '@/components/sections/ServiceCard';
import { RevealText } from '@/components/ui/RevealText';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { services } from '@/lib/data';

export function ServicesShowcase() {
  return (
    <section className="container-x py-28">
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-4">Hoe wij uw woning beschermen</p>
          <RevealText as="h2" text="Van kleine reparatie tot complete renovatie." className="max-w-3xl font-display text-hero font-semibold" />
        </div>
        <p className="max-w-xs text-sm text-fog">Altijd met garantie en persoonlijk advies. Beweeg over een dienst om te ontdekken.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
      </div>
      <div className="mt-12"><MagneticButton href="/diensten" variant="ghost" cursor="explore">Bekijk alle diensten</MagneticButton></div>
    </section>
  );
}
