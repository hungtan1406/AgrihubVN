import { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';
import { getAllProductSlugs, getAllNewsEventSlugs } from '@/lib/wordpress';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about-us', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/products', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/news', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
  ];

  const [productSlugs, newsSlugs] = await Promise.all([
    getAllProductSlugs(),
    getAllNewsEventSlugs(),
  ]);

  const productRoutes = productSlugs.map((slug) => ({
    path: `/products/${slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }));

  const newsRoutes = newsSlugs.map((slug) => ({
    path: `/news/${slug}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  }));

  const routes = [...staticRoutes, ...productRoutes, ...newsRoutes];
  const sitemapEntries: MetadataRoute.Sitemap = [];

  routes.forEach((route) => {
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

  return sitemapEntries;
}
