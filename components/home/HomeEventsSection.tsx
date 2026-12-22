import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from '@/components/Container';
import Button from '@/components/Button';
import SectionTitle from '@/components/SectionTitle';
import { ArrowUpRightIcon, TradeFairIcon } from '@/components/icons/B2bIcons';
import { Locale, Dictionary } from '@/lib/i18n';
import { formatDate, formatEventDate } from '@/lib/date';
import { NewsEvent } from '@/lib/wordpress';

interface HomeEventsSectionProps {
  currentLang: Locale;
  dict: Dictionary;
  featuredEvents?: NewsEvent[];
}

export default function HomeEventsSection({
  currentLang,
  dict,
  featuredEvents = [],
}: HomeEventsSectionProps) {
  // Tạm ẩn các sự kiện giả lập chưa có ảnh đại diện; ưu tiên sự kiện thực tế có ảnh từ WordPress CMS
  const eventsWithImages = (featuredEvents || []).filter((e) => Boolean(e.image));
  const displayEvents =
    eventsWithImages.length > 0
      ? eventsWithImages.slice(0, 3)
      : (featuredEvents || []).slice(0, 3);

  if (displayEvents.length === 0) {
    return null;
  }

  const cleanViewAllLabel = (
    dict.pages.home.viewAllEvents ?? 'Xem tất cả sự kiện'
  ).replace(/\s*→$/, '');

  const cleanReadMore = (dict.news?.readMore ?? 'Chi tiết').replace(
    /\s*→$/,
    '',
  );

  const isSingleFeatured = displayEvents.length === 1;

  return (
    <section
      id="su-kien"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-surface-tint border-b border-surface-border"
    >
      <div id="nang-luc" className="relative -top-24" />
      <Container>
        <SectionTitle
          badge={dict.pages.home.featuredEventsBadge ?? 'Sự Kiện & Triển Lãm'}
          title={dict.pages.home.featuredEventsTitle ?? 'Sự Kiện Nổi Bật'}
          subtitle={dict.pages.home.featuredEventsSubtitle}
          action={
            <Button
              href={`/${currentLang}/news?category=events`}
              variant="outline"
              size="sm"
            >
              <span>{cleanViewAllLabel}</span>
            </Button>
          }
        />

        {isSingleFeatured ? (
          (() => {
            const post = displayEvents[0];
            const formattedDate = formatDate(post.date, currentLang);
            const scheduleText =
              formatEventDate(post.eventDate, currentLang) || formattedDate;

            return (
              <Link
                href={`/${currentLang}/news/${post.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-surface-border rounded-xl overflow-hidden hover:border-primary-leaf/70 hover:shadow-soft transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf focus-visible:ring-offset-2"
              >
                {post.image && (
                  <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-surface-border bg-surface-tint">
                    <div className="relative w-full aspect-[16/9] lg:h-full lg:min-h-[260px] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                )}

                <div
                  className={`${
                    post.image ? 'lg:col-span-7' : 'lg:col-span-12'
                  } p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-5`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-tint border border-surface-border font-semibold text-primary-850">
                        <TradeFairIcon className="w-3.5 h-3.5 text-primary-leaf shrink-0" />
                        <span className="tabular-nums">{scheduleText}</span>
                      </span>
                      {post.eventLocation && (
                        <span className="font-medium text-neutral-600">
                          {post.eventLocation}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary-850 leading-snug tracking-tight group-hover:text-primary-leaf transition-colors">
                      {post.title}
                    </h3>

                    {post.excerpt && (
                      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed line-clamp-3 max-w-[65ch]">
                        {post.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-surface-border/80 flex items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm font-semibold text-primary-leaf group-hover:text-primary-850 transition-colors">
                      {cleanReadMore}
                    </span>
                    <span
                      className="w-8 h-8 rounded-md bg-surface-tint border border-surface-border text-primary-leaf group-hover:bg-primary-leaf group-hover:border-primary-leaf group-hover:text-white inline-flex items-center justify-center transition-colors shrink-0"
                      aria-hidden="true"
                    >
                      <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })()
        ) : (
          <div className="bg-white border border-surface-border rounded-xl divide-y divide-surface-border overflow-hidden">
            {displayEvents.map((post) => {
              const formattedDate = formatDate(post.date, currentLang);
              const scheduleText =
                formatEventDate(post.eventDate, currentLang) || formattedDate;

              return (
                <Link
                  key={post.slug}
                  href={`/${currentLang}/news/${post.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-5 sm:p-6 lg:px-7 lg:py-6 items-start lg:items-center hover:bg-surface-tint/60 transition-colors"
                >
                  {post.image && (
                    <div className="lg:col-span-3">
                      <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-surface-border bg-surface-tint">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 260px"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                  )}

                  <div
                    className={
                      post.image
                        ? 'lg:col-span-7 space-y-2'
                        : 'lg:col-span-10 space-y-2'
                    }
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-primary-850 tabular-nums">
                        <TradeFairIcon className="w-3.5 h-3.5 text-primary-leaf shrink-0" />
                        <span>{scheduleText}</span>
                      </span>
                      {post.eventLocation && (
                        <span className="text-neutral-600">
                          · {post.eventLocation}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-primary-850 text-base sm:text-lg leading-snug group-hover:text-primary-leaf transition-colors">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-2 flex items-center justify-end w-full pt-2 lg:pt-0 border-t lg:border-t-0 border-surface-border/70">
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary-leaf group-hover:text-primary-850 transition-colors shrink-0">
                      <span>{cleanReadMore}</span>
                      <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
