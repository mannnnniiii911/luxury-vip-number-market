import type { Metadata } from 'next';
import { Anton, DM_Sans } from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'VIP Number Shop — Exclusive VIP Mobile Numbers',
  description:
    'Find exclusive VIP mobile numbers that make you stand out. Instant transfer, 100% legal ownership, and direct WhatsApp concierge.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col items-center bg-[#F6F4EE] text-[#080808] font-sans antialiased selection:bg-[#06C3DF] selection:text-[#080808]">
        {children}
      </body>
    </html>
  );
}
