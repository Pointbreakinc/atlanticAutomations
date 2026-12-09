import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Manrope } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })
const siteUrl = 'https://www.atlanticautomations.ca'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Atlantic Automations | Custom AI & Business Automation in Atlantic Canada',
  description:
    'Custom business automation for Atlantic Canada. Automate lead follow-up, guest bookings, job costing and invoicing. Request a free 30-minute consultation.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: siteUrl,
    siteName: 'Atlantic Automations',
    title: 'Business Automation in Atlantic Canada | Atlantic Automations',
    description:
      'Custom systems for lead follow-up, guest bookings, job costing and invoicing across Atlantic Canada.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Automation in Atlantic Canada | Atlantic Automations',
    description:
      'Custom systems for lead follow-up, guest bookings, job costing and invoicing across Atlantic Canada.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/images/aa-logo.png',
    apple: '/images/aa-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'Atlantic Automations',
                url: `${siteUrl}/`,
                publisher: { '@id': `${siteUrl}/#business` },
              },
              {
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              '@id': `${siteUrl}/#business`,
              name: 'Atlantic Automations',
              url: siteUrl,
              logo: `${siteUrl}/images/aa-logo.png`,
              description:
                'Custom business automation for companies across Atlantic Canada.',
              areaServed: [
                'Newfoundland and Labrador',
                'Nova Scotia',
                'New Brunswick',
                'Prince Edward Island',
              ],
              },
            ]).replace(/</g, '\\u003c'),
          }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
