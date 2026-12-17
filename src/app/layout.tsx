import type { Metadata } from 'next';
import {
  Noto_Sans,
  Noto_Sans_Devanagari,
  Noto_Sans_Kannada,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
} from 'next/font/google';
import Script from 'next/script';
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

export const metadata: Metadata = {
  title: 'MapCheck — Free Google Maps Shop Checkup',
  description:
    'Paste your Google Maps link or type your shop name to get a simple checkup with clear steps in English, Hindi, Marathi, Tamil, Telugu, and Kannada.',
  openGraph: {
    title: 'MapCheck — Free Google Maps Shop Checkup',
    description:
      'Get a free plain-language Google Maps listing checkup, counter review QR poster, and step-by-step fixes.',
    type: 'website',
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
        {children}
      </body>
    </html>
  );
}
