import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { Locale, getDictionary, isValidLocale, defaultLocale, Dictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import Container from '@/components/Container';
import Button from '@/components/Button';
import SectionTitle from '@/components/SectionTitle';
import { ArrowUpRightIcon, TradeFairIcon } from '@/components/icons/B2bIcons';
import { getNewsEvents, NewsEvent } from '@/lib/wordpress';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{ category?: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);

  return buildPageMetadata({
    lang: currentLang,
    pathname: '/news',
    title: dict.news.metaTitle,
    description: dict.news.metaDescription,
  });
}

function formatDate(dateStr: string, lang: string): string {
  if (!dateStr) return '';
  try {
    const localeMap: Record<string, string> = {
      vi: 'vi-VN',
      en: 'en-US',
      zh: 'zh-CN',
    };
    return new Date(dateStr).toLocaleDateString(localeMap[lang] ?? 'vi-VN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function matchesFilter(post: NewsEvent, categoryParam?: string): boolean {
  if (!categoryParam) return true;
  const lower = (post.category || '').toLowerCase();
  const tags = (post.tags || []).map((t) => (t || '').toLowerCase());
  const slugs = (post.categorySlugs || []).map((s) => (s || '').toLowerCase());
  const names = (post.categories || []).map((n) => (n || '').toLowerCase());

  switch (categoryParam.toLowerCase()) {
    case 'featured':
      return (
        post.isFeatured === true ||
        lower.includes('nổi bật') ||
        lower.includes('featured') ||
        lower.includes('精选') ||
        slugs.some((s) => s.includes('noi-bat') || s.includes('featured')) ||
        names.some((n) => n.includes('nổi bật') || n.includes('featured')) ||
        tags.some(
          (t) =>
            t.includes('nổi bật') ||
            t.includes('featured') ||
            t.includes('精选'),
        )
      );
    case 'news':
      return (
        !post.isEvent &&
        (lower.includes('tin') ||
          lower.includes('news') ||
          lower.includes('新闻') ||
          slugs.some((s) => s.includes('tin-tuc') || s.includes('news')) ||
          names.some((n) => n.includes('tin') || n.includes('news')))
      );
    case 'events':
      return (
        post.isEvent === true ||
        lower.includes('kiện') ||
        lower.includes('event') ||
        lower.includes('活动') ||
        lower.includes('展会') ||
        Boolean(post.eventDate) ||
        slugs.some(
          (s) =>
            s.includes('su-kien') ||
            s.includes('event') ||
            s.includes('trien-lam'),
        ) ||
        names.some(
          (n) =>
            n.includes('sự kiện') ||
            n.includes('event') ||
            n.includes('triển lãm'),
        ) ||
        tags.some(
          (t) =>
            t.includes('kiện') ||
            t.includes('event') ||
            t.includes('triển lãm') ||
            t.includes('trade show') ||
            t.includes('展会'),
        )
      );
    case 'announcements':
      return (
        lower.includes('báo') ||
        lower.includes('announcement') ||
        lower.includes('公告') ||
        slugs.some((s) => s.includes('thong-bao') || s.includes('announcement')) ||
        names.some((n) => n.includes('thông báo') || n.includes('announcement'))
      );
    default:
      return true;
  }
}

function NewsCard({
  post,
  lang,
  dict,
}: {
  post: NewsEvent;
  lang: string;
  dict: Dictionary;
}) {
  const formattedDate = formatDate(post.date, lang);
  const isEventCard = Boolean(post.isEvent || post.eventDate);
  const cleanReadMore = (dict.news.readMore || 'Đọc thêm').replace(/\s*→$/, '');

  return (
    <Link
      href={`/${lang}/news/${post.slug}`}
      className="group bg-white border border-surface-border rounded-xl overflow-hidden hover:border-primary-leaf/60 transition-colors flex flex-col h-full"
    >
      {post.image && (
        <div className="aspect-[16/10] relative overflow-hidden bg-surface-tint border-b border-surface-border shrink-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-surface-border/80 text-xs">
            <span className="font-semibold text-primary-leaf">
              {post.category}
            </span>
            <span className="text-neutral-500 tabular-nums shrink-0">
              {formattedDate}
            </span>
          </div>

          {isEventCard && (post.eventDate || post.eventLocation) && (
            <div className="text-xs text-primary-850 mb-3 px-3 py-2 rounded-lg bg-surface-tint border border-surface-border space-y-0.5">
              {post.eventDate && (
                <div className="flex items-center gap-1.5 font-bold tabular-nums">
                  <TradeFairIcon className="w-3.5 h-3.5 text-primary-leaf shrink-0" />
                  <span>{post.eventDate}</span>
                </div>
              )}
              {post.eventLocation && (
                <div className="text-neutral-600 pl-5">{post.eventLocation}</div>
              )}
            </div>
          )}

          <h2 className="font-bold text-primary-850 text-base sm:text-lg leading-snug line-clamp-2 mb-2.5 group-hover:text-primary-leaf transition-colors">
            {post.title}
          </h2>

          {post.excerpt && (
            <p className="text-xs sm:text-sm text-neutral-600 line-clamp-3 mb-5 leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </div>

        <span className="pt-3 border-t border-surface-border/70 inline-flex items-center gap-1 text-xs font-semibold text-primary-leaf group-hover:text-primary-850 transition-colors mt-auto">
          <span>{cleanReadMore}</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export default async function NewsPage({ params, searchParams }: PageProps) {
  const { lang } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const [dict, allPosts] = await Promise.all([
    getDictionary(currentLang),
    getNewsEvents(currentLang),
  ]);

  const activeCategoryParam = resolvedSearchParams.category;
  const filteredPosts = allPosts.filter((post) =>
    matchesFilter(post, activeCategoryParam),
  );

  const filterPills = [
    { label: dict.news.filterAll, value: undefined },
    { label: dict.news.filterFeatured, value: 'featured' },
    { label: dict.news.filterNews, value: 'news' },
    { label: dict.news.filterEvents, value: 'events' },
    { label: dict.news.filterAnnouncements, value: 'announcements' },
  ];

  return (
    <div className="pt-10 sm:pt-14 bg-white">
      <Container>
        <SectionTitle
          as="h1"
          badge={
            currentLang === 'vi'
              ? 'Bản tin & Triển lãm'
              : currentLang === 'zh'
                ? '新闻与展会'
                : 'Press & Trade Shows'
          }
          title={dict.news.pageTitle}
          subtitle={dict.news.pageSubtitle}
        />

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-surface-border">
          {filterPills.map((pill) => {
            const isActive =
              pill.value === undefined
                ? !activeCategoryParam
                : activeCategoryParam?.toLowerCase() === pill.value;
            const href = pill.value
              ? `/${currentLang}/news?category=${pill.value}`
              : `/${currentLang}/news`;

            return (
              <Link
                key={pill.label}
                href={href}
                className={`min-h-[38px] inline-flex items-center px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors border ${
                  isActive
                    ? 'bg-primary-leaf text-white border-primary-leaf'
                    : 'bg-white text-neutral-700 border-surface-border hover:bg-surface-tint hover:text-primary-850'
                }`}
              >
                {pill.label}
              </Link>
            );
          })}
        </div>

        {filteredPosts.length === 0 ? (
          <p className="text-center text-neutral-600 py-14 bg-surface-tint rounded-xl border border-surface-border">
            {dict.news.noPostsFound}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <NewsCard
                key={post.slug}
                post={post}
                lang={currentLang}
                dict={dict}
              />
            ))}
          </div>
        )}
      </Container>

      {/* Closing B2B Inquiry Strip */}
      <div className="mt-14 bg-surface-tint border-t border-surface-border py-12">
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-primary-850 mb-1.5">
                {dict.news.ctaTitle}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600">
                {dict.news.ctaSubtitle}
              </p>
            </div>
            <div className="shrink-0">
              <Button
                href={`/${currentLang}/contact`}
                variant="amber"
                size="md"
              >
                {dict.news.ctaButton}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
