import type { Metadata, Viewport } from 'next';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Mirox — Free AI Reply & Quote Extension for X',
    template: '%s | Mirox',
  },
  description: 'Free, open-source Chrome extension for X/Twitter. AI-powered replies and quote tweets using your own Groq API key. No subscriptions, no accounts.',
  keywords: ['Twitter', 'X', 'AI', 'Chrome extension', 'open source', 'Groq', 'reply bot', 'free'],
  authors: [{ name: 'Ruthwik Reddy' }],
  creator: 'Ruthwik Reddy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mirox.online',
    siteName: 'Mirox',
    title: 'Mirox — Free AI Reply & Quote Extension for X',
    description: 'Free, open-source Chrome extension that writes replies and quote tweets using your own Groq API key.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mirox - AI for X',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mirox - Write 10× Faster on X',
    description: 'AI-powered replies, quotes, and tweets in your own tone.',
    images: ['/og-image.png'],
    creator: '@mirox',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#0a0a0b',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-mirox-bg antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#111113',
              border: '1px solid #27272a',
              color: '#fafafa',
            },
          }}
        />
      </body>
    </html>
  );
}
