import type { SVGProps } from 'react';

/**
 * Minimal 24×24 stroke icons — one architectural glyph per service.
 * Consistent 1.5 stroke, round caps, currentColor. Keyed by service slug.
 */
const base: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
};

export const icons: Record<string, (p: SVGProps<SVGSVGElement>) => JSX.Element> = {
  // Complete dakrenovatie — pitched roof + house
  dakrenovatie: (p) => (
    <svg {...base} {...p}><path d="M3 11 12 4l9 7" /><path d="M5 10v9h14v-9" /><path d="M10 19v-5h4v5" /></svg>
  ),
  // Platte daken — stacked flat layers
  'platte-daken': (p) => (
    <svg {...base} {...p}><rect x="3" y="6" width="18" height="4" rx="1" /><rect x="3" y="13" width="18" height="4" rx="1" /><path d="M7 10v3M17 10v3" /></svg>
  ),
  // Gevelrenovatie — brick wall
  gevelrenovatie: (p) => (
    <svg {...base} {...p}><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 9h18M3 15h18M9 4v5M15 9v6M9 15v5" /></svg>
  ),
  // Lood & zinkwerk — droplet + shield
  'lood-zinkwerk': (p) => (
    <svg {...base} {...p}><path d="M12 3s6 6 6 10a6 6 0 0 1-12 0c0-4 6-10 6-10Z" /><path d="M9.5 13a2.5 2.5 0 0 0 2.5 2.5" /></svg>
  ),
  // Schoorsteen — chimney with smoke
  schoorsteen: (p) => (
    <svg {...base} {...p}><path d="M4 20V11l8-5 8 5v9" /><rect x="14" y="4" width="3" height="6" /><path d="M9 20v-5h6v5" /></svg>
  ),
  // Dakisolatie — thermal layers + arrows
  dakisolatie: (p) => (
    <svg {...base} {...p}><path d="M3 10 12 5l9 5" /><path d="M5 12h14M5 15h14M5 18h14" /><path d="M12 5V2" /></svg>
  ),
  // Gratis dakcheck — clipboard + check
  'gratis-dakcheck': (p) => (
    <svg {...base} {...p}><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1" /><path d="m9 13 2 2 4-4" /></svg>
  ),
};

/** Fallback glyph if a slug has no dedicated icon. */
export function ServiceIcon({ slug, ...p }: { slug: string } & SVGProps<SVGSVGElement>) {
  const Icon = icons[slug] ?? ((props: SVGProps<SVGSVGElement>) => <svg {...base} {...props}><circle cx="12" cy="12" r="8" /></svg>);
  return <Icon {...p} />;
}
