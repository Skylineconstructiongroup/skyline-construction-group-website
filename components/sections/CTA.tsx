import { RevealText } from '@/components/ui/RevealText';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { site } from '@/lib/site';

export function CTA() {
  return (
    <section className="container-x py-32">
      <div className="relative overflow-hidden rounded-[2rem] border border-chalk/10 bg-chalk px-8 py-28 text-center text-void md:px-20">
        {/* blueprint + warm glow on the dark panel */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="pointer-events-none absolute -top-1/2 left-1/2 h-[130%] w-[60%] -translate-x-1/2 rounded-full bg-ember/25 blur-[120px]" />
        <p className="eyebrow-plain relative mb-6 text-ember-soft">Laat uw dak gratis beoordelen</p>
        <RevealText as="h2" text="Een €300–€500 inspectie. Bij ons gratis." className="relative mx-auto max-w-3xl justify-center font-display text-hero font-semibold text-void" />
        <p className="relative mx-auto mt-6 max-w-md text-void/70">Wij plannen maximaal 15 gratis inspecties per maand — reserveer tijdig uw plek.</p>
        <div className="relative mt-11 flex flex-wrap justify-center gap-4">
          <MagneticButton href="/contact" variant="ghost" cursor="open" arrow className="border-void/30 text-void hover:border-void">Ja, ik wil een gratis dakcheck</MagneticButton>
          <a href={`tel:${site.phoneRaw}`} data-cursor="contact" className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.14em] text-void/70 transition-colors hover:text-void">{site.phone}</a>
        </div>
      </div>
    </section>
  );
}
