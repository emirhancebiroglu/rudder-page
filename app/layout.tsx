import type { Metadata, Viewport } from 'next'
import { Inter, Fraunces, Caveat } from 'next/font/google'
import './globals.css'
import { BFCacheGuard } from '@/components/bfcache-guard'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#D4845A',
}

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://rudder.pages.dev'),
  title: 'Rudder — The anti-productivity app for ADHD brains.',
  description:
    'Stop staring at endless lists. Rudder shows you one task at a time, uses AI to unstick you, and quietly buries the tasks you ignore.',
  keywords: [
    'ADHD productivity',
    'focus app',
    'anti-productivity',
    'task management for ADHD',
    'minimalist todo list',
    'burnout prevention',
  ],
  authors: [{ name: 'Emirhan Cebiroğlu' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    type: 'website',
    url: 'https://rudder.pages.dev',
    siteName: 'Rudder',
    title: 'Rudder — The anti-productivity app for ADHD brains.',
    description:
      'Stop staring at endless lists. Rudder shows you one task at a time, uses AI to unstick you, and quietly buries the tasks you ignore.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rudder — The anti-productivity app for ADHD brains.',
    description:
      'Stop staring at endless lists. Rudder shows you one task at a time, uses AI to unstick you, and quietly buries the tasks you ignore.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${caveat.variable} bg-background`}>
      <head>
        {/* Runs before React hydrates: if the user is back-navigating from
            the 404, reload immediately so framer-motion's stale scroll
            listeners never get a chance to render the broken state. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(location.pathname==='/'&&sessionStorage.getItem('rudder:from-not-found')==='1'){sessionStorage.removeItem('rudder:from-not-found');location.reload();}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'Rudder',
              applicationCategory: 'ProductivityUserControl',
              operatingSystem: 'Web',
              description:
                'Stop staring at endless lists. Rudder shows you one task at a time, uses AI to unstick you, and quietly buries the tasks you ignore.',
              url: 'https://rudder.pages.dev',
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground overflow-x-hidden">
        <BFCacheGuard />
        {children}
      </body>
    </html>
  )
}
