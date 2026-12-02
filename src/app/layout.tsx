import type { Metadata } from 'next';
import './globals.css';
import { BRAND_INFO } from '@/data';
import { InquiryModalProvider } from '@/context/InquiryModalContext';

export const metadata: Metadata = {
  metadataBase: new URL('https://goldennang.vercel.app'),
  alternates: {
    canonical: '/',
  },
  title: '제주 황금낭 - 애플망고나무·감귤나무 화분 직송 농원 | 농업회사법인 황금낭',
  description: '부와 복을 부르는 제주 황금낭 감귤나무·애플망고나무 농원. 서귀포 토평동 직송 열매 달린 귤나무 화분·접목 애플망고 묘목, 개업화분·집들이·연말 재물운 선물.',
  keywords: '황금낭, 제주황금낭, 제주 황금낭, 제주황금남, 제주 황금남, 농업회사법인황금낭, 농업회사법인 황금낭, 제주 귤나무, 제주귤나무, 제주 귤묘목, 제주귤묘목, 제주 감귤나무, 제주감귤나무, 제주 애플망고나무, 귤나무, 귤묘목, 열매달린귤나무, 감귤나무화분, 감귤나무키우기, 애플망고나무, 제주애플망고, 유실수묘목, 어윈망고, 개업화분, 개업선물, 승진선물, 집들이선물, 재물운화분, 반려식물, 제주특산물',
  openGraph: {
    title: '황금낭 (GOLDEN NANG) - 제주 프리미엄 유실수 & 애플망고',
    description: '부와 복을 부르는 귤나무·애플망고나무 농장 제주 황금낭. 서귀포 산지직송 반려 유실수 화분과 고당도 생과.',
    url: 'https://goldennang.vercel.app',
    siteName: '황금낭',
    images: [
      {
        url: 'https://shop-phinf.pstatic.net/20231104_254/1699073431135lz391_JPEG/%C8%B2%B1%DD%B3%B6_%B9%E8%B3%CA_%BD%BA%B8%B6%C6%AE%BD%BA%C5%E4%BE%EE-002.jpg',
        width: 1200,
        height: 630,
        alt: '황금낭 제주 애플망고 농장 대표 이미지',
      },
    ],
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '황금낭 (GOLDEN NANG) - 제주 프리미엄 유실수 & 애플망고',
    description: '부와 복을 부르는 귤나무·애플망고나무 농장 제주 황금낭.',
    images: ['https://shop-phinf.pstatic.net/20231104_254/1699073431135lz391_JPEG/%C8%B2%B1%DD%B3%B6_%B9%E8%B3%CA_%BD%BA%B8%B6%C6%AE%BD%BA%C5%E4%BE%EE-002.jpg'],
  },
  icons: {
    icon: 'https://shop-phinf.pstatic.net/20260319_220/17738786621381F8sw_PNG/58835582220599131_121153573.png',
    shortcut: 'https://shop-phinf.pstatic.net/20260319_220/17738786621381F8sw_PNG/58835582220599131_121153573.png',
    apple: 'https://shop-phinf.pstatic.net/20260319_220/17738786621381F8sw_PNG/58835582220599131_121153573.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION || 'oYopnuEESwkXNFrcwLpYxoH7RnGlUzjHaJ2oiwDifS4',
    other: {
      'naver-site-verification':
        process.env.NAVER_SITE_VERIFICATION || '4af9925ff0013820282e2aa6c58f005ca40b336d',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BRAND_INFO.name,
    alternateName: BRAND_INFO.brandName,
    description: BRAND_INFO.subSlogan,
    image: BRAND_INFO.logos.symbol,
    telephone: BRAND_INFO.tel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '토평남로27번길 44',
      addressLocality: '서귀포시',
      addressRegion: '제주특별자치도',
      addressCountry: 'KR',
    },
    url: 'https://goldennang.vercel.app',
    sameAs: [
      BRAND_INFO.links.smartstore,
      BRAND_INFO.links.coupang,
      BRAND_INFO.links.youtube,
      BRAND_INFO.links.instagram,
      BRAND_INFO.links.blog,
      BRAND_INFO.links.cafe,
      BRAND_INFO.links.kakaoChannel,
    ],
    priceRange: '₩₩',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
  };

  return (
    <html lang="ko">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-stone-900 antialiased selection:bg-teal-600 selection:text-white overflow-x-hidden w-full max-w-full">
        <InquiryModalProvider>
          {children}
        </InquiryModalProvider>
      </body>
    </html>
  );
}
