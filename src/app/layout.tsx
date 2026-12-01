import type { Metadata, Viewport } from 'next';
import { Nunito, Press_Start_2P } from 'next/font/google';
import { BABY_CONFIG } from '@/config/babyConfig';
import './globals.css';

const nunito = Nunito({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-sans',
  display: 'swap',
});

const pressStart2P = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pixel',
  display: 'swap',
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000';

const ogImagePath = BABY_CONFIG.gallery[0]?.src || '/images/baby/baby_gallery_day1_sleep_1796010103396.jpg';
const seoTitle = `Thiệp Mời Tiệc Đầy Tháng ${BABY_CONFIG.baby.name} | ${BABY_CONFIG.event.dateDisplay.vi}`;
const seoDescription = `30 ngày yêu thương – Hành trình pixel-art tương tác và thiệp mời tiệc đầy tháng của ${BABY_CONFIG.baby.name} ngày ${BABY_CONFIG.event.dateDisplay.vi} tại ${BABY_CONFIG.event.venueAddress.vi}.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: seoTitle,
  description: seoDescription,
  keywords: [
    'thiệp mời đầy tháng',
    'tiệc đầy tháng',
    BABY_CONFIG.baby.name,
    BABY_CONFIG.baby.shortName,
    'pixel baby adventure',
    'thiệp đầy tháng online',
    'one-month celebration',
  ],
  authors: [{ name: BABY_CONFIG.baby.parentsNames.vi }],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: SITE_URL,
    siteName: `Pixel Baby Adventure – ${BABY_CONFIG.baby.shortName}`,
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: ['en_US'],
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 900,
        alt: `Thiệp mời tiệc đầy tháng ${BABY_CONFIG.baby.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: seoTitle,
    description: seoDescription,
    images: [ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#FFFBF2',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${nunito.variable} ${pressStart2P.variable} scroll-smooth`}
    >
      <body className="bg-[#FFFBF2] text-[#3E261B] antialiased selection:bg-[#FAD4DF] selection:text-[#3E261B] min-h-screen">
        {children}
      </body>
    </html>
  );
}
