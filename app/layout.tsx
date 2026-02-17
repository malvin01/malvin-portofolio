import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Malvin Saputra — Engineering Lead & Backend Architect',
  description:
    'Strategic and hands-on Engineering Lead with expertise in Golang microservices, backend architecture, cloud-native systems, and AI innovation. Currently leading QLeap platform at Erajaya Group serving 17,000+ employees.',
  keywords: [
    'Malvin Saputra',
    'Engineering Lead',
    'Backend Engineer',
    'Golang',
    'Microservices',
    'React',
    'AI Engineer',
    'Software Engineer',
    'Jakarta',
    'Indonesia',
  ],
  authors: [{ name: 'Malvin Saputra', url: 'https://www.linkedin.com/in/malvin18/' }],
  openGraph: {
    title: 'Malvin Saputra — Engineering Lead & Backend Architect',
    description:
      'Engineering Lead specializing in Golang microservices, AI innovation, and scalable backend systems.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Malvin Saputra — Engineering Lead',
    description: 'Engineering Lead · Backend Architect · AI Innovator',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Sora:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay antialiased">
        {children}
      </body>
    </html>
  )
}
