import './globals.css'
import { Geist } from 'next/font/google'
import { getServerSession } from 'next-auth'
import { authOptions, trainingAuthConfigured } from '@/lib/auth'
import SessionProvider from '@/components/SessionProvider'
import AppShell from '@/components/AppShell'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'City Coaching — Mon entraînement',
  description: 'Choisis ton programme, fais tes séances et suis ta progression à City Coaching Archiac.',
  manifest: '/manifest.webmanifest',
  applicationName: 'City Coaching',
  appleWebApp: {
    capable: true,
    title: 'City Coaching',
    statusBarStyle: 'black-translucent',
  },
  formatDetection: { telephone: false },
  icons: {
    icon: '/brand/city-192.png',
    apple: '/brand/city-180.png',
  },
  openGraph: {
    title: 'City Coaching',
    description: 'Choisis ton programme, fais tes séances et suis ta progression à City Coaching Archiac.',
    images: ['/brand/city-512.png'],
  },
}

export const viewport = {
  themeColor: '#151410',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
}

export default async function RootLayout({ children }) {
  const session = trainingAuthConfigured() ? await getServerSession(authOptions) : null

  return (
    <html lang="fr" className={geistSans.variable}>
      <body className="bg-surface-0 text-surface-900 min-h-screen antialiased">
        <SessionProvider session={session}>
          <AppShell>{children}</AppShell>
        </SessionProvider>
      </body>
    </html>
  )
}
