import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/providers/SmoothScroll';
import { Cursor } from '@/components/ui/Cursor';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { site } from '@/lib/site';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.skylineconstructions.nl'),
  title: { default: 'Skyline Construction Group | Dakrenovatie & Dakisolatie Specialist', template: '%s | Skyline Construction Group' },
  description: 'Professionele dakrenovatie, dakisolatie met subsidie en gevelrenovatie. Gratis dakcheck aanvragen — 500+ tevreden huiseigenaren, 10 jaar garantie.',
  keywords: ['dakdekker', 'dakrenovatie', 'gevelrenovatie', 'schoorsteen renovatie', 'dakisolatie', 'gratis dakcheck'],
  openGraph: { title: site.name, description: 'Uw dak weer 15+ jaar zorgeloos. Gratis dakcheck, tot €3.250 ISDE-subsidie.', type: 'website', locale: 'nl_NL', siteName: site.name },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'RoofingContractor', name: site.legal,
    telephone: site.phoneRaw, email: site.email, url: 'https://www.skylineconstructions.nl',
    address: { '@type': 'PostalAddress', streetAddress: site.address.street, postalCode: site.address.zip, addressLocality: site.address.city, addressCountry: 'NL' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '500' },
    areaServed: 'NL',
  };
  return (
    <html lang="nl" className={`${sans.variable} ${display.variable}`}>
      <body className="grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <SmoothScroll>
          <Cursor />
          <Navbar />
          <FloatingActions />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
