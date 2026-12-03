import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from '@/data/site';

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Goudy+Bookletter+1911&family=Inter+Tight:wght@300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
