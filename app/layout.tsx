import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NEXOV — Digital Product Development & Technology Solutions',
  description:
    'Building Digital Experiences That Move Businesses Forward. NEXOV combines thoughtful design, modern technology, and purposeful development to turn ideas into meaningful digital products.',
  metadataBase: new URL('https://nexov.in'),
  openGraph: {
    title: 'NEXOV — Building Digital Experiences That Move Businesses Forward',
    description:
      'From intuitive interfaces to powerful digital products, NEXOV transforms ideas into modern, scalable, and meaningful experiences.',
    url: 'https://nexov.in',
    siteName: 'NEXOV',
    type: 'website',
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
