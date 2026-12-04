import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from '@/components/Container';
import Button from '@/components/Button';
import SectionTitle from '@/components/SectionTitle';
import { ArrowUpRightIcon, TradeFairIcon } from '@/components/icons/B2bIcons';
import { Locale, Dictionary } from '@/lib/i18n';
import { NewsEvent } from '@/lib/wordpress';

interface HomeEventsSectionProps {
  currentLang: Locale;
  dict: Dictionary;
  featuredEvents?: NewsEvent[];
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

export default function HomeEventsSection({
  currentLang,
  dict,
  featuredEvents = [],
}: HomeEventsSectionProps) {
  const fallbackEvents: NewsEvent[] = [
    {
      id: 1001,
      slug:
        currentLang === 'en'
          ? 'agrihub-at-vietnam-foodexpo-2025'
          : currentLang === 'zh'
            ? 'agrihub-canjia-vietnam-foodexpo-2025'
            : 'agrihub-tham-gia-vietnam-foodexpo-2025',
      lang: currentLang,
      title:
        currentLang === 'en'
          ? 'Agrihub Vietnam at Vietnam Foodexpo 2025 – SECC, Ho Chi Minh City'
          : currentLang === 'zh'
            ? 'Agrihub越南参展Vietnam Foodexpo 2025 – 胡志明市SECC'
            : 'Agrihub Vietnam tham gia Vietnam Foodexpo 2025 tại SECC',
      excerpt:
        currentLang === 'en'
          ? 'Agrihub Vietnam will exhibit at Vietnam Foodexpo 2025 showcasing export-grade fruit powders, freeze-dried fruits, and aseptic purees.'
          : currentLang === 'zh'
            ? 'Agrihub Vietnam将参加2025年越南食品博览会，在胡志明市SECC展示出口级果粉、冻干果干及无菌果浆等拳头产品。'
            : 'Agrihub Vietnam sẽ có mặt tại Vietnam Foodexpo 2025 (19–22/11/2025) tại SECC TP. HCM với gian hàng trưng bày bột trái cây, trái cây sấy thăng hoa và nước cốt xuất khẩu.',
      content: '',
      date: '2025-11-01T00:00:00',
      image: null,
      category:
        currentLang === 'en'
          ? 'Trade Exhibition'
          : currentLang === 'zh'
            ? '国际展会'
            : 'Triển lãm',
      tags: ['triển lãm', 'foodexpo', 'nổi bật'],
      eventDate:
        currentLang === 'en'
          ? 'Nov 19–22, 2025'
          : currentLang === 'zh'
            ? '2025年11月19-22日'
            : '19/11/2025 – 22/11/2025',
      eventLocation:
        currentLang === 'en'
          ? 'SECC, Ho Chi Minh City'
          : currentLang === 'zh'
            ? '胡志明市SECC'
            : 'SECC, TP. Hồ Chí Minh',
    },
    {
      id: 1004,
      slug:
        currentLang === 'en'
          ? 'agrihub-thaifex-anuga-asia-2025'
          : currentLang === 'zh'
            ? 'agrihub-thaifex-anuga-asia-2025'
            : 'agrihub-trien-lam-thaifex-anuga-asia-2025',
      lang: currentLang,
      title:
        currentLang === 'en'
          ? 'Agrihub Showcases Tropical Fruit Ingredients at THAIFEX – Anuga Asia 2025'
          : currentLang === 'zh'
            ? 'Agrihub亮相2025亚洲世界食品博览会THAIFEX – Anuga Asia'
            : 'Agrihub giới thiệu nguyên liệu trái cây nhiệt đới tại THAIFEX – Anuga Asia 2025',
      excerpt:
        currentLang === 'en'
          ? 'Connecting global B2B buyers with premium freeze-dried mango, dragon fruit puree, and spray-dried lime powders in Bangkok.'
          : currentLang === 'zh'
            ? '在曼谷与全球B2B买家对接优质冻干芒果、红心火龙果原浆与喷雾干燥柠檬粉供应链。'
            : 'Kết nối các đối tác thu mua nguyên liệu thực phẩm quốc tế với các sản phẩm xoài sấy thăng hoa, puree thanh long và bột chanh sấy phun tại Bangkok.',
      content: '',
      date: '2025-05-28T00:00:00',
      image: null,
      category:
        currentLang === 'en'
          ? 'Trade Exhibition'
          : currentLang === 'zh'
            ? '国际展会'
            : 'Triển lãm',
      tags: ['triển lãm', 'thaifex', 'nổi bật'],
      eventDate:
        currentLang === 'en'
          ? 'May 27–31, 2025'
          : currentLang === 'zh'
            ? '2025年5月27-31日'
            : '27/05/2025 – 31/05/2025',
      eventLocation:
        currentLang === 'en'
          ? 'IMPACT Challenger, Bangkok, Thailand'
          : currentLang === 'zh'
            ? '泰国曼谷IMPACT展览中心'
            : 'IMPACT Challenger, Bangkok, Thái Lan',
    },
    {
      id: 1005,
      slug:
        currentLang === 'en'
          ? 'agrihub-gulfood-dubai-2026'
          : currentLang === 'zh'
            ? 'agrihub-gulfood-dubai-2026'
            : 'agrihub-tham-gia-gulfood-dubai-2026',
      lang: currentLang,
      title:
        currentLang === 'en'
          ? 'Agrihub Explores Middle East Markets at Gulfood Dubai 2026'
          : currentLang === 'zh'
            ? 'Agrihub参展2026年迪拜海湾食品展Gulfood – 拓展中东市场'
            : 'Agrihub tham dự Triển lãm Gulfood Dubai 2026 – Tiếp cận thị trường Trung Đông',
      excerpt:
        currentLang === 'en'
          ? 'Expanding halal-certified fruit powders and freeze-dried ingredients across Middle Eastern and North African food industry networks.'
          : currentLang === 'zh'
            ? '展示全线符合清真（Halal）标准的深加工果粉与原浆原料，深耕中东及北非高品质市场。'
            : 'Giới thiệu các dòng sản phẩm đạt chuẩn quốc tế Halal và ISO 22000, mở rộng hợp tác xuất khẩu nông sản chế biến sang thị trường Trung Đông và Bắc Phi.',
      content: '',
      date: '2026-01-15T00:00:00',
      image: null,
      category:
        currentLang === 'en'
          ? 'Trade Exhibition'
          : currentLang === 'zh'
            ? '国际展会'
            : 'Triển lãm',
      tags: ['triển lãm', 'gulfood', 'nổi bật'],
      eventDate:
        currentLang === 'en'
          ? 'Feb 17–21, 2026'
          : currentLang === 'zh'
            ? '2026年2月17日-21日'
            : '17/02/2026 – 21/02/2026',
      eventLocation:
        currentLang === 'en'
          ? 'Dubai World Trade Centre (DWTC), UAE'
          : currentLang === 'zh'
            ? '阿联酋迪拜世界贸易中心（DWTC）'
            : 'Dubai World Trade Centre (DWTC), UAE',
    },
  ];

  const displayEvents =
    featuredEvents && featuredEvents.length > 0
      ? featuredEvents.length >= 3
        ? featuredEvents
        : [
            ...featuredEvents,
            ...fallbackEvents.filter(
              (f) => !featuredEvents.some((e) => e.slug === f.slug),
            ),
          ].slice(0, 3)
      : fallbackEvents;

  const cleanViewAllLabel = (
    dict.pages.home.viewAllEvents ?? 'Xem tất cả sự kiện'
  ).replace(/\s*→$/, '');

  const cleanReadMore = (dict.news?.readMore ?? 'Chi tiết').replace(
    /\s*→$/,
    '',
  );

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

        {/* International Trade Show Schedule Ledger — Zero Fake Placeholder Boxes */}
        <div className="bg-white border border-surface-border rounded-xl divide-y divide-surface-border overflow-hidden">
          {displayEvents.map((post) => {
            const formattedDate = formatDate(post.date, currentLang);
            const scheduleText = post.eventDate || formattedDate;

            return (
              <Link
                key={post.slug}
                href={`/${currentLang}/news/${post.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-5 sm:p-6 lg:px-7 lg:py-6 items-start lg:items-center hover:bg-surface-tint/60 transition-colors"
              >
                {/* Column 1: Schedule & Venue */}
                <div className="lg:col-span-3 space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary-850 tabular-nums">
                    <TradeFairIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                    <span>{scheduleText}</span>
                  </div>
                  {post.eventLocation && (
                    <div className="text-xs text-neutral-600 pl-6 leading-snug">
                      {post.eventLocation}
                    </div>
                  )}
                </div>

                {/* Column 2: Exhibition Headline & Summary */}
                <div
                  className={
                    post.image ? 'lg:col-span-6 space-y-1.5' : 'lg:col-span-7 space-y-1.5'
                  }
                >
                  <h3 className="font-bold text-primary-850 text-base sm:text-lg leading-snug group-hover:text-primary-leaf transition-colors">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  )}
                </div>

                {/* Column 3: Optional Authentic Photo + Action */}
                <div
                  className={`${
                    post.image ? 'lg:col-span-3' : 'lg:col-span-2'
                  } flex items-center justify-between lg:justify-end gap-4 w-full pt-2 lg:pt-0 border-t lg:border-t-0 border-surface-border/70`}
                >
                  {post.image && (
                    <div className="relative w-24 aspect-[16/10] rounded-md overflow-hidden border border-surface-border shrink-0 hidden sm:block">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary-leaf group-hover:text-primary-850 transition-colors shrink-0">
                    <span>{cleanReadMore}</span>
                    <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
