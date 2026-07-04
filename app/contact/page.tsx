import type { Metadata } from 'next';
import { QuoteWizard } from '@/components/sections/QuoteWizard';
import { RevealText } from '@/components/ui/RevealText';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Gratis dakcheck & offerte', description: 'Vraag uw gratis dakcheck of vrijblijvende offerte aan. Binnen 24 uur reactie.' };

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden pt-32 mesh">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-40" />
      <section className="container-x relative grid gap-14 pb-28 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow mb-5">Gratis dakcheck & offerte</p>
          <RevealText as="h1" text="Laten we uw dak zorgeloos maken." className="font-display text-display font-semibold" />
          <p className="mt-6 max-w-md text-lg text-mist">Vul de aanvraag in — het duurt minder dan een minuut. Wij nemen binnen 24 uur contact met u op.</p>

          <div className="mt-10 inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-sm text-mist">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember/60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ember" /></span>
            Gemiddelde reactietijd: binnen 24 uur
          </div>

          <div className="mt-12 space-y-6">
            <Detail label="Telefoon" value={site.phone} href={`tel:${site.phoneRaw}`} />
            <Detail label="E-mail" value={site.email} href={`mailto:${site.email}`} />
            <Detail label="WhatsApp" value="Stuur ons een bericht" href={site.whatsapp} />
            <div>
              <p className="eyebrow mb-1">Adres</p>
              <p className="text-mist">{site.address.street}<br />{site.address.zip} {site.address.city}</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {site.badges.map((b) => <span key={b} className="rounded-full border border-concrete px-3 py-1 text-xs text-mist">{b}</span>)}
          </div>
        </div>
        <div><QuoteWizard /></div>
      </section>
    </div>
  );
}

function Detail({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} data-cursor="contact" className="block group">
      <p className="eyebrow mb-1">{label}</p>
      <p className="text-xl text-chalk transition-colors group-hover:text-copper">{value}</p>
    </a>
  );
}
