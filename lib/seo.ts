import { Metadata } from 'next';
import { Locale } from './i18n/types';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://agrihub.vn'
).replace(/\/+$/, '');

interface SeoParams {
  lang: Locale;
  path?: string;
  pathname?: string;
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  type?: 'website' | 'article';
}

const localeMap: Record<Locale, string> = {
  vi: 'vi_VN',
  en: 'en_US',
  zh: 'zh_CN',
};

const brandByLang: Record<Locale, string> = {
  vi: 'Agrihub Việt Nam',
  en: 'Agrihub Vietnam',
  zh: 'Agrihub 越南',
};

const defaultKeywordsByLang: Record<Locale, string[]> = {
  vi: [
    'nguyên liệu nông sản chế biến',
    'bột trái cây xuất khẩu',
    'trái cây sấy thăng hoa',
    'trái cây cấp đông IQF',
    'nước cốt chanh dây',
    'bột ổi sấy phun',
    'gia công OEM nông sản',
    'Agrihub Việt Nam',
  ],
  en: [
    'fruit powder supplier Vietnam',
    'freeze-dried fruit exporter',
    'IQF frozen mango Vietnam',
    'passion fruit puree B2B',
    'guava powder bulk',
    'OEM fruit ingredients',
    'Agrihub Vietnam',
  ],
  zh: [
    '越南果粉供应商',
    '冻干果干出口商',
    'IQF速冻水果批发',
    '无籽百香果原浆',
    '番石榴粉原料',
    '农产品OEM代工',
    'Agrihub 越南',
  ],
};

export function buildPageMetadata({
  lang,
  path = '',
  pathname,
  title,
  description,
  keywords,
  ogImage = '/images/og-default.jpg',
  type = 'website',
}: SeoParams): Metadata {
  const rawPath = pathname ?? path ?? '';
  const cleanPath = rawPath
    ? rawPath.startsWith('/')
      ? rawPath
      : `/${rawPath}`
    : '';
  const currentUrl = `${SITE_URL}/${lang}${cleanPath}`;
  const resolvedKeywords =
    keywords || defaultKeywordsByLang[lang] || defaultKeywordsByLang.vi;
  const resolvedOgImage = ogImage.startsWith('http')
    ? ogImage
    : `${SITE_URL}${ogImage}`;
  const brandName = brandByLang[lang] || brandByLang.vi;
  const socialTitle = title.includes('Agrihub')
    ? title
    : `${title} | ${brandName}`;

  return {
    title,
    description,
    keywords: resolvedKeywords,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: currentUrl,
      languages: {
        vi: `${SITE_URL}/vi${cleanPath}`,
        en: `${SITE_URL}/en${cleanPath}`,
        'zh-CN': `${SITE_URL}/zh${cleanPath}`,
        'x-default': `${SITE_URL}/vi${cleanPath}`,
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      url: currentUrl,
      siteName: brandName,
      locale: localeMap[lang] || 'vi_VN',
      alternateLocale: Object.values(localeMap).filter(
        (l) => l !== localeMap[lang],
      ),
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [resolvedOgImage],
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
  };
}
