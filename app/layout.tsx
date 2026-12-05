import type { Metadata, Viewport } from 'next';

import { JsonLd } from '@/components/JsonLd';
import { site } from '@/content/data';
import { defaultDescription, personSchema, siteUrl, websiteSchema } from '@/lib/seo';

import './globals.css';

const title = `${site.name} · ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${site.name}` },
  description: defaultDescription,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: defaultDescription,
    url: '/',
    siteName: site.name,
    type: 'profile',
    locale: 'en_GB'
  },
  twitter: { card: 'summary', title, description: defaultDescription },
  robots: { index: true, follow: true, googleBot: { 'max-snippet': -1, 'max-image-preview': 'large' } }
};

export const viewport: Viewport = {
  themeColor: '#bfe8dc'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <JsonLd data={[personSchema, websiteSchema]} />
      </body>
    </html>
  );
}
