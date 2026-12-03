import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import './globals.css'

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'Oscar — Mechanical Engineering Portfolio',
    template: '%s | Oscar — Mechanical Engineering Portfolio',
  },
  description: 'Mechanical Engineering student at QUT. Building things that move, simulate, and occasionally work on the first try.',
  keywords: ['mechanical engineering', 'QUT', 'CAD', 'FEA', 'SolidWorks', 'ANSYS', 'MATLAB', 'portfolio', 'projects'],
  authors: [{ name: 'Oscar' }],
  creator: 'Oscar',
  publisher: 'Oscar',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://oscar-portfolio.vercel.app',
    siteName: 'Oscar — Mechanical Engineering Portfolio',
    title: 'Oscar — Mechanical Engineering Portfolio',
    description: 'Mechanical Engineering student at QUT. Building things that move, simulate, and occasionally work on the first try.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Oscar - Mechanical Engineering Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oscar — Mechanical Engineering Portfolio',
    description: 'Mechanical Engineering student at QUT. Building things that move, simulate, and occasionally work on the first try.',
    images: ['/og-image.svg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" class={`${spaceGrotesk.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body class="min-h-screen flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}