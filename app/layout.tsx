import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Inter_Tight } from 'next/font/google';
import './globals.css';

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sebastian Speiser / Web Developer Portfolio',
  description:
    'Portfolio of Sebastian Speiser, web developer. Projects, skills, and contact information.',
  applicationName: 'Sebastian Speiser Portfolio',
  keywords: [
    'Sebastian Speiser',
    'web developer',
    'portfolio',
    'frontend',
    'full stack',
    'Next.js',
    'React',
    'TypeScript',
    'JavaScript',
    'Expo',
    'mobile development',
    'UI/UX',
    'web design',
    'software engineer',
  ],
  authors: [{ name: 'Sebastian Speiser' }],
  creator: 'Sebastian Speiser',
  publisher: 'Sebastian Speiser',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f2ec' },
    { media: '(prefers-color-scheme: dark)', color: '#121211' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
