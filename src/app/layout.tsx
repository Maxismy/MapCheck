import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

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
  return (
    <html lang="en" suppressHydrationWarning>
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
