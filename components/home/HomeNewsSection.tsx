import React from 'react';
import Link from 'next/link';
import Container from '@/components/Container';
import Button from '@/components/Button';
import SectionTitle from '@/components/SectionTitle';
import NewsCoverImage from '@/components/home/NewsCoverImage';
import { ArrowUpRightIcon } from '@/components/icons/B2bIcons';
import { Locale, Dictionary } from '@/lib/i18n';
import {
  NewsEvent,
  normalizeNewsTitle,
  extractCleanNewsExcerpt,
} from '@/lib/wordpress';

interface HomeNewsSectionProps {
  currentLang: Locale;
  dict: Dictionary;
  featuredNews?: NewsEvent[];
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

export default function HomeNewsSection({
  currentLang,
  dict,
  featuredNews = [],
}: HomeNewsSectionProps) {
  const fallbackNews: NewsEvent[] = [
    {
      id: 1002,
      slug:
        currentLang === 'en'
          ? 'agrihub-exports-fruit-powder-to-middle-east'
          : currentLang === 'zh'
            ? 'agrihub-chukou-guofen-dao-zhongdong'
            : 'agrihub-xuat-khau-bot-trai-cay-sang-trung-dong',
      lang: currentLang,
      title:
        currentLang === 'en'
          ? 'Agrihub Expands Fruit Powder Exports to the Middle East'
          : currentLang === 'zh'
            ? 'Agrihub扩大果粉出口至中东市场'
            : 'Agrihub mở rộng xuất khẩu bột trái cây sang thị trường Trung Đông',
      excerpt:
        currentLang === 'en'
          ? "The first commercial shipments of Agrihub's Dragon Fruit Powder and Mango Powder have been successfully delivered to UAE partners, establishing a reliable supply chain for functional food manufacturers."
          : currentLang === 'zh'
            ? 'Agrihub的首批红心火龙果粉和芒果粉商业货物已成功交付至阿联酋合作伙伴，为中东地区功能食品制造商建立了稳定的供应链。'
            : 'Lô hàng bột thanh long và bột xoài đầu tiên từ Agrihub đã được giao thành công đến UAE, mở ra chuỗi cung ứng ổn định cho các nhà sản xuất tại Trung Đông.',
      content: '',
      date: '2025-10-15T00:00:00',
      image: null,
      category:
        currentLang === 'en'
          ? 'News'
          : currentLang === 'zh'
            ? '新闻'
            : 'Tin tức',
      tags: ['xuất khẩu', 'trung đông', 'halal'],
    },
    {
      id: 1003,
      slug:
        currentLang === 'en'
          ? 'halal-certification-expands-export-markets'
          : currentLang === 'zh'
            ? 'qingzhen-renzheng-kuozhan-chukou-shichang'
            : 'chung-nhan-halal-mo-rong-thi-truong-xuat-khau',
      lang: currentLang,
      title:
        currentLang === 'en'
          ? 'Agrihub Achieves Halal Certification – Opening Muslim-Market Export Channels'
          : currentLang === 'zh'
            ? 'Agrihub获得清真认证 – 开拓穆斯林市场出口渠道'
            : 'Agrihub đạt chứng nhận Halal – Mở rộng thị trường xuất khẩu Muslim',
      excerpt:
        currentLang === 'en'
          ? 'Agrihub Vietnam has received Halal certification for its fruit powder and puree product lines, opening access to 57 OIC member countries.'
          : currentLang === 'zh'
            ? 'Agrihub Vietnam的果粉和果浆产品线已获得清真认证，开放进入57个伊斯兰合作组织成员国市场。'
            : 'Agrihub Vietnam vừa nhận chứng nhận Halal cho dòng sản phẩm bột trái cây và nước cốt, mở ra cơ hội thâm nhập sâu vào 57 quốc gia thành viên OIC.',
      content: '',
      date: '2025-09-20T00:00:00',
      image: null,
      category:
        currentLang === 'en'
          ? 'Announcement'
          : currentLang === 'zh'
            ? '公告'
            : 'Thông báo',
      tags: ['halal', 'chứng nhận', 'xuất khẩu'],
    },
    {
      id: 1006,
      slug:
        currentLang === 'en'
          ? 'standardizing-batch-coa-and-b2b-quality-traceability'
          : currentLang === 'zh'
            ? 'biaozhunhua-pici-coa-yu-b2b-zhiliang-suyuan'
            : 'chuan-hoa-ho-so-coa-va-kiem-soat-chat-luong-lo-hang-b2b',
      lang: currentLang,
      title:
        currentLang === 'en'
          ? 'Standardizing Batch-Level COA Verification and Traceability for F&B Buyers'
          : currentLang === 'zh'
            ? '完善逐批次COA检测报告与B2B原料全程溯源体系'
            : 'Chuẩn hóa hồ sơ kiểm nghiệm COA và truy xuất nguồn gốc từng lô hàng B2B',
      excerpt:
        currentLang === 'en'
          ? 'Every commercial shipment of Agrihub fruit powders, freeze-dried fruits, and purees includes batch-specific COA documentation under ISO 22000 and HACCP standards.'
          : currentLang === 'zh'
            ? 'Agrihub出厂的每一批次果粉、冻干果干及原果浆均随附逐批COA分析证书，严格符合ISO 22000与HACCP食品安全标准。'
            : 'Mỗi lô nguyên liệu bột trái cây, trái cây sấy và nước cốt xuất xưởng từ Agrihub đều đính kèm hồ sơ COA kiểm soát chỉ tiêu hóa lý, vi sinh theo chuẩn ISO 22000 và HACCP.',
      content: '',
      date: '2025-08-12T00:00:00',
      image: null,
      category:
        currentLang === 'en'
          ? 'News'
          : currentLang === 'zh'
            ? '新闻'
            : 'Tin tức',
      tags: ['chất lượng', 'coa', 'iso 22000'],
    },
  ];

  const rawNews =
    featuredNews && featuredNews.length > 0
      ? featuredNews.length >= 3
        ? featuredNews.slice(0, 3)
        : [
            ...featuredNews,
            ...fallbackNews.filter(
              (f) => !featuredNews.some((n) => n.slug === f.slug),
            ),
          ].slice(0, 3)
      : fallbackNews;

  const displayNews = rawNews.map((post) => {
    const cleanTitle = normalizeNewsTitle(post.title);
    const cleanExcerpt = extractCleanNewsExcerpt(
      post.excerpt,
      post.content,
      cleanTitle,
    );
    return {
      ...post,
      title: cleanTitle || post.title,
      excerpt: cleanExcerpt || post.excerpt,
    };
  });

  const cleanViewAllNews = (
    dict.pages.home.viewAllNews ?? 'Xem tất cả tin tức'
  ).replace(/\s*→$/, '');
  const cleanReadMore = (dict.news?.readMore ?? 'Đọc thêm').replace(
    /\s*→$/,
    '',
  );
  const brandLabel = dict.common.brandName || 'Agrihub Vietnam';

  const count = displayNews.length;
  const gridColsClass =
    count === 1
      ? 'grid-cols-1'
      : count === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="tin-tuc"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-surface-tint border-b border-surface-border"
    >
      <div id="xuat-khau" className="relative -top-24" />
      <Container>
        <SectionTitle
          badge={dict.pages.home.featuredNewsBadge}
          title={dict.pages.home.featuredNewsTitle ?? 'Tin Tức Nổi Bật'}
          subtitle={dict.pages.home.featuredNewsSubtitle}
          action={
            <Button href={`/${currentLang}/news`} variant="outline" size="sm">
              <span>{cleanViewAllNews}</span>
            </Button>
          }
        />

        {count > 0 && (
          <div className={`grid ${gridColsClass} gap-6 lg:gap-7 items-stretch`}>
            {displayNews.map((post, idx) => {
              const isSingle = count === 1;
              const isTabletLead = count === 3 && idx === 0;
              const formattedDate = formatDate(post.date, currentLang);

              return (
                <article
                  key={post.slug}
                  className={`h-full ${
                    isTabletLead ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <Link
                    href={`/${currentLang}/news/${post.slug}`}
                    className={`group h-full bg-white border border-surface-border rounded-xl overflow-hidden hover:border-primary-leaf/70 hover:shadow-soft transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf focus-visible:ring-offset-2 ${
                      isSingle
                        ? 'flex flex-col md:grid md:grid-cols-12'
                        : isTabletLead
                          ? 'flex flex-col md:grid md:grid-cols-12 lg:flex lg:flex-col'
                          : 'flex flex-col'
                    }`}
                  >
                    {/* Media Stage */}
                    <div
                      className={
                        isSingle
                          ? 'w-full md:col-span-6 border-b md:border-b-0 md:border-r border-surface-border shrink-0'
                          : isTabletLead
                            ? 'w-full md:col-span-6 border-b md:border-b-0 md:border-r lg:border-r-0 lg:border-b border-surface-border shrink-0'
                            : 'w-full border-b border-surface-border shrink-0'
                      }
                    >
                      <NewsCoverImage
                        src={post.image}
                        alt={post.title}
                        category={post.category}
                        brandLabel={brandLabel}
                        sizes={
                          isSingle
                            ? '(max-width: 768px) 100vw, 50vw'
                            : isTabletLead
                              ? '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px'
                              : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px'
                        }
                        className={
                          isSingle
                            ? 'aspect-[3/2] md:aspect-auto md:h-full md:min-h-[250px]'
                            : isTabletLead
                              ? 'aspect-[3/2] md:aspect-auto md:h-full md:min-h-[240px] lg:aspect-[3/2] lg:h-auto lg:min-h-0'
                              : 'aspect-[3/2]'
                        }
                      />
                    </div>

                    {/* Editorial Content Body */}
                    <div
                      className={`p-5 sm:p-6 flex flex-col flex-1 justify-between ${
                        isSingle
                          ? 'md:col-span-6 sm:p-7'
                          : isTabletLead
                            ? 'md:col-span-6'
                            : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-tint border border-surface-border text-[11px] font-semibold text-primary-850">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-primary-leaf shrink-0"
                              aria-hidden="true"
                            />
                            <span>{post.category}</span>
                          </span>
                          {formattedDate && (
                            <time
                              dateTime={post.date}
                              className="text-xs text-neutral-500 tabular-nums shrink-0"
                            >
                              {formattedDate}
                            </time>
                          )}
                        </div>

                        <h3 className="text-[17px] sm:text-lg font-bold text-primary-850 leading-snug tracking-tight line-clamp-2 group-hover:text-primary-leaf transition-colors">
                          {post.title}
                        </h3>

                        {post.excerpt && (
                          <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        )}
                      </div>

                      <div className="pt-4 mt-5 border-t border-surface-border/80 flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-[13px] font-semibold text-primary-850 group-hover:text-primary-leaf transition-colors">
                          {cleanReadMore}
                        </span>
                        <span
                          className="w-7 h-7 rounded-md bg-surface-tint border border-surface-border text-primary-leaf group-hover:bg-primary-leaf group-hover:border-primary-leaf group-hover:text-white inline-flex items-center justify-center transition-colors shrink-0"
                          aria-hidden="true"
                        >
                          <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
