import type { Metadata } from 'next';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { RevealText } from '@/components/ui/RevealText';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Spoed & lekkage', description: 'Acute lekkage of stormschade? Wij reageren binnen 24 uur. Bel direct of app ons.' };

const tips = [
  'Dek de lekkage indien mogelijk veilig af (emmer/zeil).',
  'Vermijd het natte gebied binnenshuis en schakel stroom lokaal uit.',
  'Maak foto’s voor uw verzekering — wij adviseren u verder.',
];

export default function SpoedPage() {
  return (
    <div className="relative flex min-h-[100svh] items-center overflow-hidden bg-void pt-24 mesh">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-ember/20 blur-[110px]" />
      <div className="container-x relative z-10 text-center">
        <p className="eyebrow mb-6 inline-flex justify-center text-ember">
          <span className="relative mr-1 flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember/60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ember" /></span>
          Spoed · binnen 24 uur reactie
        </p>
        <RevealText as="h1" text="Lekkage of stormschade? Wij komen in actie." className="mx-auto max-w-4xl justify-center font-display text-display font-semibold" />
        <p className="mx-auto mt-6 max-w-xl text-lg text-mist">Wacht niet tot de schade groter wordt. Neem direct contact op — wij plannen zo snel mogelijk een noodreparatie in.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton href={`tel:${site.phoneRaw}`} cursor="contact" arrow>Bel direct {site.phone}</MagneticButton>
          <MagneticButton href={site.whatsapp} variant="ghost" cursor="contact">App ons</MagneticButton>
        </div>

        <div className="mx-auto mt-14 max-w-2xl rounded-[1.4rem] glass p-6 text-left">
          <p className="eyebrow mb-4">Wat u nu zelf kunt doen</p>
          <ul className="space-y-3">
            {tips.map((t, i) => (
              <li key={t} className="flex gap-3 text-sm text-mist"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-chalk text-[11px] text-void">{i + 1}</span>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
