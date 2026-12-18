import type { Metadata } from 'next';
import {
  Noto_Sans,
  Noto_Sans_Devanagari,
  Noto_Sans_Kannada,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
} from 'next/font/google';
import Script from 'next/script';
import { PwaRegister } from '@/components/common/PwaRegister';
import { getSiteUrl } from '@/lib/config/site';
import './globals.css';

const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-noto-sans',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-devanagari',
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-tamil',
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-telugu',
});

const notoKannada = Noto_Sans_Kannada({
  subsets: ['kannada'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-kannada',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'MapCheck — Free Google Maps Shop Checkup',
  description:
    'Paste your Google Maps link or type your shop name to get a simple checkup with clear steps in English, Hinglish, Hindi, Marathi, Tamil, Telugu, and Kannada.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MapCheck — Free Google Maps Shop Checkup',
    description:
      'Get a free plain-language Google Maps listing checkup, counter review QR poster, 4-in-1 Starter Kit, and step-by-step fixes.',
    type: 'website',
    url: '/',
    siteName: 'MapCheck',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MapCheck — Free Google Maps Shop Checkup',
    description:
      'Free zero-login Google Maps visibility audit & step-by-step fixes in 7 Indian languages.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    notoSans.variable,
    notoDevanagari.variable,
    notoTamil.variable,
    notoTelugu.variable,
    notoKannada.variable,
  ].join(' ');

  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="studio-canvas paper-grain min-h-screen text-slate-900"
      >
        <Script src="/ext-guard.js" strategy="beforeInteractive" />
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
