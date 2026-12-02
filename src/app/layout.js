import './globals.css'
import { getServerSession } from 'next-auth'
import { authOptions, trainingAuthConfigured } from '@/lib/auth'
import SessionProvider from '@/components/SessionProvider'
import AppShell from '@/components/AppShell'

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
    icon: '/app-icons/city-coaching-192.png',
    apple: '/app-icons/city-coaching-180.png',
  },
  openGraph: {
    title: 'City Coaching',
    description: 'Choisis ton programme, fais tes séances et suis ta progression à City Coaching Archiac.',
    images: ['/logo-city-coaching.png'],
  },
}

export const viewport = {
  themeColor: '#0b0b0d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
}

export default async function RootLayout({ children }) {
  const session = trainingAuthConfigured() ? await getServerSession(authOptions) : null

  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface-0 text-surface-900 min-h-screen antialiased">
        <SessionProvider session={session}>
          <AppShell>{children}</AppShell>
        </SessionProvider>
      </body>
    </html>
  )
}
