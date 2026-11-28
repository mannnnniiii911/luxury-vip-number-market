import type { Metadata } from 'next';
import { Anton, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-anton',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vip-number-shop.vercel.app'),
  title: 'VIP Number Shop — Exclusive VIP Mobile Numbers in India',
  description:
    'Discover exceptional VIP mobile numbers. Official TRAI MNP porting, 100% legal ownership, and direct WhatsApp concierge.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'VIP Number Shop — Exclusive VIP Mobile Numbers',
    description:
      'Browse 1,187+ verified VIP mobile numbers with smart pattern search, instant price filtering, and TRAI MNP porting.',
    url: 'https://vip-number-shop.vercel.app',
    siteName: 'VIP Number Shop',
    locale: 'en_IN',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'VIP Number Shop',
      url: 'https://vip-number-shop.vercel.app',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-6290969079',
        contactType: 'customer support',
        areaServed: 'IN',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://vip-number-shop.vercel.app',
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col items-center bg-[#F6F4EE] text-[#080808] font-sans antialiased selection:bg-[#06C3DF] selection:text-[#080808]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
