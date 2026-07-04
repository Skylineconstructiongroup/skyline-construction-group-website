import type { MetadataRoute } from 'next';
import { services, projects } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.skylineconstructions.nl';
  const routes = ['', '/diensten', '/projecten', '/werkwijze', '/over-ons', '/contact', '/spoed', '/vacatures', '/nieuws']
    .map((r) => ({ url: base + r, lastModified: new Date() }));
  const s = services.map((x) => ({ url: `${base}/diensten/${x.slug}`, lastModified: new Date() }));
  const p = projects.map((x) => ({ url: `${base}/projecten/${x.slug}`, lastModified: new Date() }));
  return [...routes, ...s, ...p];
}
