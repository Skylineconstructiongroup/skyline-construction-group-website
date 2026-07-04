import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { Stats } from '@/components/sections/Stats';
import { Pillars } from '@/components/sections/Pillars';
import { CTA } from '@/components/sections/CTA';
import { Parallax } from '@/components/ui/Parallax';
import { RevealText } from '@/components/ui/RevealText';

export const metadata: Metadata = { title: 'Over ons | 15+ jaar dakervaring', description: 'Al 15+ jaar de dakspecialist die ziet wat anderen missen. 500+ tevreden huiseigenaren, gratis dakcheck en schriftelijke garantie.' };

export default function OverOnsPage() {
  return (
    <>
      <PageHero eyebrow="Dit is Skyline Construction Group" title="De dakspecialist die ziet wat anderen missen." image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80" />

      <section className="container-x grid gap-14 py-28 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:h-max">
          <p className="eyebrow mb-6">Onze belofte</p>
          <RevealText as="h2" variant="blur" text="Wij behandelen uw woning zoals wij onze eigen woning zouden behandelen." className="font-display text-hero font-semibold text-gradient" />
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-mist">
          <p>Veel huiseigenaren ontdekken dakproblemen pas als het te laat is — wanneer een lekkage de slaapkamer bereikt of een storm dakpannen losrukt. Skyline Construction Group is opgericht om dat te veranderen.</p>
          <p>Met meer dan 15 jaar ervaring en 500+ afgeronde projecten weten wij precies waar we naar moeten kijken. Onze gratis dakcheck brengt de staat van uw dak in kaart voordat kleine problemen uitgroeien tot grote kosten. Eerlijk advies, heldere offertes en geen verrassingen achteraf.</p>
          <p>Of het nu gaat om een complete dakrenovatie, dakisolatie met subsidie of een dringende reparatie — dat merkt u aan het resultaat.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-concrete/60 shadow-float">
            <Parallax speed={0.12} className="absolute inset-0 h-[122%] -top-[11%]">
              <Image src="https://images.unsplash.com/photo-1763665814605-a6489a3bf2a0?auto=format&fit=crop&w=1400&q=80" alt="Vakwerk van Skyline" fill sizes="50vw" className="object-cover" />
            </Parallax>
          </div>
        </div>
      </section>

      <Stats />
      <Pillars />
      <CTA />
    </>
  );
}
