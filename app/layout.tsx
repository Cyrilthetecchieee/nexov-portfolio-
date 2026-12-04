import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/data/site';
import MotionEngine from '@/components/layout/MotionEngine';
import NexovPreloader from '@/components/layout/NexovPreloader';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-cinzel',
  display: 'swap',
  adjustFontFallback: true,
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
  adjustFontFallback: true,
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
  adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.homeTitle,
    template: '%s | NEXOV',
  },
  description: siteConfig.seo.homeDescription,
  keywords: siteConfig.seo.keywords,
  metadataBase: new URL(siteConfig.baseUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteConfig.seo.homeTitle,
    description: siteConfig.seo.homeDescription,
    url: siteConfig.baseUrl,
    siteName: siteConfig.logoText,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seo.homeTitle,
    description: siteConfig.seo.homeDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`is-loading ${cinzel.variable} ${cormorant.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#134F42" />
      </head>
      <body suppressHydrationWarning>
        <NexovPreloader />
        <MotionEngine />
        <div id="site">{children}</div>
      </body>
    </html>
  );
}
