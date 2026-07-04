import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative grid min-h-[85vh] place-items-center overflow-hidden bg-void text-center mesh">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />
      <div className="relative">
        <p className="font-display text-mega font-bold leading-none text-outline">404</p>
        <p className="mt-6 text-lg text-mist">Deze pagina bestaat niet — of is verplaatst.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" data-cursor="open" className="rounded-full bg-chalk px-7 py-3.5 text-sm font-medium text-void shadow-float transition-shadow hover:shadow-luxe">Terug naar home</Link>
          <Link href="/contact" data-cursor="open" className="rounded-full border border-chalk/25 px-7 py-3.5 text-sm text-chalk transition-colors hover:border-chalk">Gratis dakcheck</Link>
        </div>
      </div>
    </div>
  );
}
