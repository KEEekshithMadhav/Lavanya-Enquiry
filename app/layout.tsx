import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { consultantConfig } from '@/config/consultant';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(consultantConfig.siteUrl),
  title: consultantConfig.metadata.title,
  description: consultantConfig.metadata.description,
  alternates: {
    canonical: '/property-enquiry',
  },
  openGraph: {
    title: consultantConfig.metadata.title,
    description: consultantConfig.metadata.description,
    url: consultantConfig.siteUrl,
    siteName: consultantConfig.organization,
    type: 'website',
  },
  icons: {
    icon: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
