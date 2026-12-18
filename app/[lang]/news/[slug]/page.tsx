import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Locale, getDictionary, isValidLocale, defaultLocale } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import Container from '@/components/Container';
import Button from '@/components/Button';
import { ArrowUpRightIcon, TradeFairIcon } from '@/components/icons/B2bIcons';
import { formatDate, formatEventDate } from '@/lib/date';
import { getAllNewsEventSlugs, getNewsEventBySlug } from '@/lib/wordpress';

export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllNewsEventSlugs();
  const params: { lang: string; slug: string }[] = [];

  (['vi', 'en', 'zh'] as const).forEach((lang) => {
    slugs.forEach((slug) => {
      params.push({ lang, slug });
    });
  });

  return params;
}

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);
  const post = await getNewsEventBySlug(slug, currentLang);

  const title = post?.title ?? dict.news.pageTitle;
  const description = post?.excerpt ?? dict.news.metaDescription;

  return buildPageMetadata({
    lang: currentLang,
    pathname: `/news/${slug}`,
    title,
    description,
    ogImage: post?.image || undefined,
    type: 'article',
  });
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const [dict, post] = await Promise.all([
    getDictionary(currentLang),
    getNewsEventBySlug(slug, currentLang),
  ]);

  if (!post) {
    notFound();
  }

  const formattedDate = formatDate(post.date, currentLang);
  const formattedEventDate = formatEventDate(post.eventDate, currentLang);

  return (
    <div className="py-8 sm:py-12 lg:py-14 bg-white">
      <Container>
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="pb-6 mb-8 border-b border-surface-border">
            <ol className="text-xs sm:text-sm text-neutral-600 flex items-center gap-2 flex-wrap">
              <li>
                <Link
                  href={`/${currentLang}`}
                  className="hover:text-primary-leaf transition-colors"
                >
                  {dict.nav.home}
                </Link>
              </li>
              <li aria-hidden="true" className="text-neutral-400">
                /
              </li>
              <li>
                <Link
                  href={`/${currentLang}/news`}
                  className="hover:text-primary-leaf transition-colors"
                >
                  {dict.nav.news}
                </Link>
              </li>
              <li aria-hidden="true" className="text-neutral-400">
                /
              </li>
              <li
                className="text-primary-850 font-semibold line-clamp-1"
                aria-current="page"
              >
                {post.title}
              </li>
            </ol>
          </nav>

          {/* Editorial Article Header (< 75ch measure) */}
          <header className="pb-8 mb-8 border-b border-surface-border">
            <div className="flex flex-wrap items-center gap-3 mb-4 text-xs">
              <span className="font-semibold text-primary-leaf border-l-2 border-primary-leaf pl-2.5">
                {post.category}
              </span>
              <span aria-hidden="true" className="text-neutral-300">
                ·
              </span>
              <span className="text-neutral-500 tabular-nums">{formattedDate}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-primary-850 tracking-tight leading-[1.2] text-balance mb-5">
              {post.title}
            </h1>

            {(post.eventDate || post.eventLocation) && (
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-primary-850 bg-surface-tint rounded-lg px-4 py-3.5 border border-surface-border mt-4">
                {formattedEventDate && (
                  <span className="inline-flex items-center gap-2 tabular-nums">
                    <TradeFairIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                    <strong>{dict.news.eventDateLabel}:</strong>
                    <span>{formattedEventDate}</span>
                  </span>
                )}
                {post.eventLocation && (
                  <span className="inline-flex items-center gap-2">
                    <strong>{dict.news.eventLocationLabel}:</strong>
                    <span>{post.eventLocation}</span>
                  </span>
                )}
              </div>
            )}

            {post.image && (
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-surface-border mt-7 bg-surface-tint">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                  priority
                />
              </div>
            )}
          </header>

          {/* Untranslated Vietnamese-only post fallback notice */}
          {currentLang !== 'vi' && post.isTranslatedForLocale === false && (
            <div
              role="note"
              className="mb-8 p-4 sm:p-5 rounded-xl bg-surface-tint border border-primary-leaf/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <p className="text-xs sm:text-sm text-primary-900 leading-relaxed">
                {currentLang === 'zh'
                  ? '本文目前仅提供越南语原版内容，中文译文正在补充中。'
                  : 'This article is currently published in Vietnamese only. An English translation is in progress.'}
              </p>
              <Button
                href={`/vi/news/${post.slug}`}
                variant="outline"
                size="sm"
                className="shrink-0"
              >
                {currentLang === 'zh' ? '查看越南语原文' : 'Read in Vietnamese'}
              </Button>
            </div>
          )}

          {/* Editorial Article Body */}
          <article
            className="
              article-content mb-10
              prose prose-neutral max-w-none
              prose-headings:text-primary-850 prose-headings:font-bold prose-headings:tracking-tight
              prose-h2:text-xl md:prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-3
              prose-h3:text-lg md:prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-2.5
              prose-p:text-neutral-700 prose-p:leading-relaxed prose-p:mb-4
              prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-4 prose-ul:text-neutral-700
              prose-ol:list-decimal prose-ol:pl-6 prose-ol:mb-4 prose-ol:text-neutral-700
              prose-li:mb-1.5
              prose-a:text-primary-leaf prose-a:underline hover:prose-a:text-primary-850
              prose-strong:font-bold prose-strong:text-neutral-900
              prose-blockquote:border-l-2 prose-blockquote:border-primary-leaf prose-blockquote:pl-4 prose-blockquote:not-italic prose-blockquote:text-neutral-600
              prose-img:rounded-lg
            "
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {post.externalUrl && (
            <div className="mb-8">
              <a
                href={post.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-surface-tint text-primary-850 border border-surface-border hover:border-primary-leaf transition-colors"
              >
                <span>{dict.news.externalLinkLabel}</span>
                <ArrowUpRightIcon className="w-4 h-4 text-primary-leaf shrink-0" />
              </a>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-surface-border">
            <Button href={`/${currentLang}/news`} variant="pill" size="sm">
              {dict.news.backToNews.replace(/^\s*←\s*/, '')}
            </Button>
            <Button
              href={`/${currentLang}/contact?type=quote`}
              variant="amber"
              size="sm"
            >
              {dict.news.ctaButton}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
