import Link from 'next/link';
import { nav, site } from '@/lib/site';
import { Logo } from '@/components/ui/Logo';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-concrete/60 bg-anthracite">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-20" />

      {/* oversized wordmark strip */}
      <div className="container-x relative pt-20">
        <span aria-hidden className="block select-none font-display text-[15vw] font-bold leading-none text-outline opacity-60">SKYLINE</span>
      </div>

      <div className="container-x relative grid gap-12 pb-16 pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="h-20 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-fog">{site.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {site.badges.map((b) => <span key={b} className="rounded-full border border-concrete px-3 py-1 text-xs text-mist">{b}</span>)}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-5">Pagina's</p>
          <ul className="space-y-2.5 text-sm text-fog">
            {nav.map((n) => <li key={n.href}><Link href={n.href} className="link-underline hover:text-chalk">{n.label}</Link></li>)}
            <li><Link href="/spoed" className="link-underline text-ember hover:text-ember-soft">Spoed / lekkage</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-5">Contact</p>
          <ul className="space-y-2.5 text-sm text-fog">
            <li><a href={`tel:${site.phoneRaw}`} className="link-underline hover:text-chalk">{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="link-underline hover:text-chalk">{site.email}</a></li>
            <li className="pt-2 text-mist">{site.address.street}<br />{site.address.zip} {site.address.city}</li>
          </ul>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" data-cursor="contact" className="mt-5 inline-flex items-center gap-2 text-sm text-chalk link-underline">WhatsApp ons →</a>
        </div>
      </div>

      <div className="container-x relative flex flex-col justify-between gap-2 border-t border-concrete/60 py-6 text-xs text-fog md:flex-row">
        <span>© {new Date().getFullYear()} {site.legal}</span>
        <span>VCA gecertificeerd · 10 jaar garantie · Heel Nederland</span>
      </div>
    </footer>
  );
}
