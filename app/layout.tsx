import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { PwaInstall } from '@/components/pwa-install'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://dotxiv.vercel.app'),
  applicationName: 'DotXiv',
  title: { default: 'DotXiv', template: '%s | DotXiv' },
  description: 'DotXiv is an astronomy olympiad guide with structured notes, study roadmaps, celestial mechanics, stellar astronomy, cosmology, galactic astronomy, and observational astronomy resources for BDOAA and IOAA preparation.',
  keywords: ['DotXiv', 'DotXiv Astronomy Olympiad guide', 'astronomy olympiad', 'BDOAA', 'IOAA', 'celestial mechanics', 'stellar astronomy', 'cosmology', 'galactic astronomy', 'observational astronomy'],
  authors: [{ name: 'DotXiv' }],
  creator: 'DotXiv',
  publisher: 'DotXiv',
  verification: { google: 'QdX4ONxEMz8YUWY8roQaQTlRx2EYmtPWMlvoMaDzHl' },
  generator: 'v0.app',
  alternates: { canonical: '/' },
  openGraph: { title: 'DotXiv — Understand the universe from first principles', description: 'Rigorous astrophysics and cosmology notes for curious minds.', url: 'https://dotxiv.vercel.app', siteName: 'DotXiv', type: 'website', images: [{ url: '/dotxiv-browser-logo.png', width: 1600, height: 1200, alt: 'DotXiv orbital logo' }] },
  twitter: { card: 'summary_large_image', title: 'DotXiv — Astrophysics & Cosmology Notes', description: 'Rigorous notes and problem sets for curious minds.', images: ['/dotxiv-browser-logo.png'] },
  appleWebApp: { capable: true, title: 'DotXiv', statusBarStyle: 'black-translucent' },
  icons: {
    icon: [
      { url: '/icons/icon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icons/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/icons/icon-192.png'],
    apple: [{ url: '/icons/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#09090b' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <PwaInstall />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': 'https://dotxiv.vercel.app/#website',
              name: 'DotXiv',
              alternateName: 'DotXiv Astronomy Olympiad Guide',
              url: 'https://dotxiv.vercel.app/',
              description: 'Astronomy olympiad notes, study roadmaps, and astrophysics resources.',
              publisher: {
                '@type': 'Organization',
                '@id': 'https://dotxiv.vercel.app/#organization',
                name: 'DotXiv',
                url: 'https://dotxiv.vercel.app/',
                logo: 'https://dotxiv.vercel.app/dotxiv-browser-logo.png',
              },
            }),
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
