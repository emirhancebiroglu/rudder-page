import type { Metadata } from 'next'
import { Inter, Fraunces, Caveat } from 'next/font/google'
import './globals.css'
import { BFCacheGuard } from '@/components/bfcache-guard'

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
  title: 'OTAT — One Task At A Time',
  description:
    'The anti-productivity app for ADHD brains. Stop staring at endless lists. Rudder shows you one task at a time, uses AI to unstick you when you freeze, and quietly buries the tasks you ignore.',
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
      </head>
      <body className="font-sans antialiased bg-background text-foreground overflow-x-hidden">
        <BFCacheGuard />
        {children}
      </body>
    </html>
  )
}
