import type { Metadata, Viewport } from 'next';
import { Manrope, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { site } from '../lib/data';

const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  title: `${site.brand} | ${site.title}`,
  description: site.description,
  keywords: ['Lari Tissera', 'lariti', 'creadora de contenido', 'UGC', 'moda', 'lifestyle', 'Córdoba', 'influencer', 'outfits'],
  authors: [{ name: site.name }],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    title: `${site.brand} | ${site.title}`,
    description: site.description,
    siteName: site.brand,
    images: site.about.photo ? [{ url: site.about.photo }] : undefined,
  },
  twitter: { card: 'summary_large_image', title: `${site.brand} | ${site.title}`, description: site.description },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
