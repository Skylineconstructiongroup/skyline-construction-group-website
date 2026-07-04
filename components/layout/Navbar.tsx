'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { nav, site } from '@/lib/site';
import { Logo } from '@/components/ui/Logo';
import { cn } from '@/lib/utils';

/** Floating nav that hides on scroll-down, returns on scroll-up. Glass on scroll. */
export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 320);
      last = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenu(false); }, [pathname]);
  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <motion.header initial={{ y: -120 }} animate={{ y: hidden ? -120 : 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-x-0 top-0 z-[900]">
      <div className={cn('mx-auto mt-4 flex w-[min(1480px,94vw)] items-center justify-between rounded-full px-6 py-2.5 transition-all duration-500', scrolled ? 'glass' : 'bg-transparent')}>
        <Link href="/" data-cursor="view" className="flex items-center" aria-label="Skyline Construction Group — home">
          <Logo priority className="h-12 md:h-14" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              data-cursor="explore"
              className={cn('relative rounded-full px-4 py-2 text-sm transition-colors duration-300', isActive(n.href) ? 'text-chalk' : 'text-fog hover:text-chalk')}
            >
              {isActive(n.href) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-chalk/[0.06]" transition={{ type: 'spring', stiffness: 350, damping: 32 }} />}
              <span className="relative">{n.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href={`tel:${site.phoneRaw}`} data-cursor="contact" className="hidden text-sm text-mist hover:text-chalk sm:block">{site.phone}</a>
          <Link href="/contact" data-cursor="open" className="group relative overflow-hidden rounded-full bg-chalk px-5 py-2.5 text-sm font-medium text-void shadow-float transition-shadow hover:shadow-luxe">
            <span className="absolute inset-0 translate-y-full bg-white/15 transition-transform duration-500 ease-silk group-hover:translate-y-0" />
            <span className="relative">Gratis dakcheck</span>
          </Link>
          <button onClick={() => setMenu((m) => !m)} className="lg:hidden" aria-label="Menu" data-cursor="explore">
            <div className="space-y-1.5"><span className="block h-px w-6 bg-chalk" /><span className="block h-px w-6 bg-chalk" /></div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mx-auto mt-2 flex w-[94vw] flex-col gap-1 rounded-3xl glass p-4 lg:hidden">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className={cn('rounded-2xl px-4 py-3 text-lg transition-colors', isActive(n.href) ? 'bg-chalk/[0.06] text-chalk' : 'text-mist hover:bg-chalk/5 hover:text-chalk')}>{n.label}</Link>
            ))}
            <Link href="/spoed" onClick={() => setMenu(false)} className="mt-1 rounded-2xl px-4 py-3 text-lg text-ember">Spoed / lekkage</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
