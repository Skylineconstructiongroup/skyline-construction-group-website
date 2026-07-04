import Image from 'next/image';
import { RevealText } from '@/components/ui/RevealText';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Parallax } from '@/components/ui/Parallax';

const points = [
  'Direct merkbaar lagere energiekosten na isolatie',
  'Tot €3.250 ISDE-subsidie terug — wij regelen de aanvraag gratis',
  'Verbeter uw energielabel en verhoog uw woningwaarde',
  'Comfortabeler wonen: warmer in de winter, koeler in de zomer',
];

export function SubsidyBanner() {
  return (
    <section className="border-y border-concrete/60 bg-anthracite py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-5">Dakisolatie met subsidie</p>
          <RevealText as="h2" text="Tot €3.250 subsidie op uw dakisolatie." className="font-display text-hero font-semibold" />
          <ul className="mt-10 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-mist"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ember/12 text-[11px] text-ember">✓</span><span>{p}</span></li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-6">
            <div>
              <p className="font-display text-4xl font-semibold text-chalk">€500–€2.500</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-fog">Besparing per jaar</p>
            </div>
            <div className="h-12 w-px bg-concrete" />
            <MagneticButton href="/diensten/dakisolatie" cursor="open" arrow>Bereken uw besparing</MagneticButton>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-concrete/60 shadow-float">
          <Parallax speed={0.14} className="absolute inset-0 h-[124%] -top-[12%]">
            <Image src="https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?auto=format&fit=crop&w=1200&q=80" alt="Dakisolatie werkzaamheden" fill sizes="50vw" className="object-cover" />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-tr from-chalk/25 to-transparent" />
          {/* floating subsidy chip */}
          <div className="absolute bottom-5 left-5 rounded-2xl glass px-5 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-fog">ISDE-subsidie</p>
            <p className="font-display text-2xl font-semibold text-chalk">tot €3.250</p>
          </div>
        </div>
      </div>
    </section>
  );
}
