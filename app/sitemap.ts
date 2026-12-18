import { MetadataRoute } from 'next';
import { locales, Locale } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';
import { getAllProductSlugs, getNewsEvents } from '@/lib/wordpress';

export const revalidate = 60;

const HREFLANG_MAP: Record<Locale, string> = {
  vi: 'vi',
  en: 'en',
  zh: 'zh-CN',
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about-us', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/products', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/news', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
  ];

  const [productSlugs, newsVi, newsEn, newsZh] = await Promise.all([
    getAllProductSlugs(),
    getNewsEvents('vi'),
    getNewsEvents('en'),
    getNewsEvents('zh'),
  ]);

  const productRoutes = productSlugs.map((slug) => ({
    path: `/products/${slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }));

  const sharedRoutes = [...staticRoutes, ...productRoutes];
  const sitemapEntries: MetadataRoute.Sitemap = [];

  sharedRoutes.forEach((route) => {
    locales.forEach((lang) => {
      sitemapEntries.push({
        url: `${SITE_URL}/${lang}${route.path}`,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: {
            vi: `${SITE_URL}/vi${route.path}`,
            en: `${SITE_URL}/en${route.path}`,
            'zh-CN': `${SITE_URL}/zh${route.path}`,
          },
        },
      });
    });
  });

  // Per-locale news URLs (only emit translated/valid articles for each locale)
  const newsByLocale: Record<Locale, Set<string>> = {
    vi: new Set(newsVi.map((n) => n.slug)),
    en: new Set(newsEn.map((n) => n.slug)),
    zh: new Set(newsZh.map((n) => n.slug)),
  };

  locales.forEach((lang) => {
    newsByLocale[lang].forEach((slug) => {
      const languages: Record<string, string> = {};
      locales.forEach((altLang) => {
        if (newsByLocale[altLang].has(slug)) {
          languages[HREFLANG_MAP[altLang]] =
            `${SITE_URL}/${altLang}/news/${slug}`;
        }
      });

      sitemapEntries.push({
        url: `${SITE_URL}/${lang}/news/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: { languages },
      });
    });
  });

  return sitemapEntries;
}
