import type { Metadata } from 'next';
import { Playfair_Display, Mulish } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

const mulish = Mulish({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mulish',
});

export const metadata: Metadata = {
  title: {
    default: 'Det Indre Spejl | damernes.dk',
    template: '%s | damernes.dk',
  },
  description: 'Når det, du oplever som en svaghed, i virkeligheden er en uintegreret styrke. Et vidensmagasin om kvinders psykologi og indre arketyper.',
  keywords: ['arketyper', 'kvinders psykologi', 'selvhypnose', 'mental load', 'sensitivitet', 'spejling', 'integration'],
  authors: [{ name: 'Jacob Strachotta', url: 'https://jacobstrachotta.dk' }],
  creator: 'Jacob Strachotta',
  publisher: 'damernes.dk',
  metadataBase: new URL('https://damernes.dk'),
  openGraph: {
    type: 'website',
    locale: 'da_DK',
    url: 'https://damernes.dk',
    siteName: 'Det Indre Spejl',
    title: 'Det Indre Spejl | damernes.dk',
    description: 'Et vidensmagasin om kvinders psykologi og indre arketyper.',
    images: [
      {
        url: '/images/hero.png',
        width: 1200,
        height: 630,
        alt: 'Det Indre Spejl - damernes.dk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Det Indre Spejl | damernes.dk',
    description: 'Et vidensmagasin om kvinders psykologi og indre arketyper.',
    images: ['/images/hero.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

// JSON-LD WebSite Schema
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Det Indre Spejl',
  alternateName: 'damernes.dk',
  url: 'https://damernes.dk',
  description: 'Et vidensmagasin om kvinders psykologi og indre arketyper.',
  publisher: {
    '@type': 'Person',
    name: 'Jacob Strachotta',
    url: 'https://jacobstrachotta.dk',
  },
  inLanguage: 'da-DK',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${playfair.variable} ${mulish.variable} antialiased bg-stone-50 text-stone-900 font-sans`}>
        {children}
      </body>
    </html>
  );
}
