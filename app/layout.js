import './globals.css';
import { Inter, Lora } from 'next/font/google';
import { Providers } from '@/lib/providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Right Media - MMU News & Regional Coverage',
    template: '%s | Right Media',
  },
  description: 'Mountains of the Moon University news, regional coverage, sports, and community updates. Your trusted source for MMU and regional news.',
  keywords: ['MMU', 'Mountains of the Moon University', 'Uganda news', 'university news', 'regional news'],
  authors: [{ name: 'Right Media Team' }],
  creator: 'Right Media',
  publisher: 'Right Media',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Right Media',
    title: 'Right Media - MMU News & Regional Coverage',
    description: 'Mountains of the Moon University news, regional coverage, sports, and community updates.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Right Media - MMU News & Regional Coverage',
    description: 'Mountains of the Moon University news, regional coverage, sports, and community updates.',
    creator: '@rightmedia',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/icons/icon-192x192.png',
    apple: '/icons/icon-192x192.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Right Media',
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#001F54' },
    { media: '(prefers-color-scheme: dark)', color: '#800000' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`} suppressHydrationWarning>
      <body className="antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
