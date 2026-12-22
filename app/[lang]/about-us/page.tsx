import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import {
  Locale,
  getDictionary,
  isValidLocale,
  defaultLocale,
  getAboutUsContent,
  getSupplyChainContent,
  getHomePageUi,
} from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import Container from '@/components/Container';
import Button from '@/components/Button';
import SectionTitle from '@/components/SectionTitle';
import PartnerCarousel from '@/components/PartnerCarousel';
import {
  CheckBadgeIcon,
  FactoryPlantIcon,
  GlobeTradeIcon,
  ShieldCheckIcon,
  TradeFairIcon,
  WhyChooseIcon,
} from '@/components/icons/B2bIcons';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);

  return buildPageMetadata({
    lang: currentLang,
    path: '/about-us',
    title: dict.pages.aboutUs.title,
    description: dict.pages.aboutUs.subtitle,
  });
}

export default async function AboutUsPage({ params }: PageProps) {
  const { lang } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);
  const content = getAboutUsContent(currentLang);
  const supply = getSupplyChainContent(currentLang);
  const homeUi = getHomePageUi(currentLang);

  const supplyMetrics = [
    { value: supply.stat1, label: supply.stat1Label },
    { value: supply.stat2, label: supply.stat2Label },
    { value: supply.stat3, label: supply.stat3Label },
    { value: supply.stat4, label: supply.stat4Label },
  ];

  const applicationGallery = [
    {
      src: '/images/applications/beverages.jpg',
      label:
        currentLang === 'vi'
          ? 'Nguyên liệu cho đồ uống & trà trái cây'
          : currentLang === 'zh'
            ? '饮品与果茶加工原料'
            : 'Beverage & Fruit Tea Formulations',
    },
    {
      src: '/images/applications/dairy.jpg',
      label:
        currentLang === 'vi'
          ? 'Phối liệu sữa chua & kem công nghiệp'
          : currentLang === 'zh'
            ? '发酵乳与冰淇淋风味配料'
            : 'Dairy, Yogurt & Frozen Desserts',
    },
    {
      src: '/images/applications/bakery.jpg',
      label:
        currentLang === 'vi'
          ? 'Ứng dụng bánh nướng & kẹo dẻo'
          : currentLang === 'zh'
            ? '烘焙糕点与糖果制造'
            : 'Bakery & Confectionery Manufacturing',
    },
    {
      src: '/images/applications/sauces.jpg',
      label:
        currentLang === 'vi'
          ? 'Puree & cô đặc cho sốt, mứt, nhân bánh'
          : currentLang === 'zh'
            ? '原果浆与浓缩果酱馅料'
            : 'Purees & Concentrates for Sauces & Fillings',
    },
  ];

  return (
    <div className="flex flex-col bg-white">
      {/* Band 1: Tinted Split Hero — Company Profile + Studio Ingredient Visual */}
      <section className="py-12 sm:py-16 lg:py-20 bg-surface-tint border-b border-surface-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center border-l-2 border-primary-leaf pl-2.5 text-xs font-semibold text-primary-leaf tracking-wide">
                {content.badge}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-850 tracking-tight leading-[1.2] text-balance">
                {dict.pages.aboutUs.title}
              </h1>

              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-[65ch]">
                {dict.pages.aboutUs.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button
                  href={`/${currentLang}/contact`}
                  variant="amber"
                  size="md"
                >
                  <span>{content.closingCtaPrimary}</span>
                </Button>
                <Button
                  href={`/${currentLang}/products`}
                  variant="outline"
                  size="md"
                >
                  <span>{content.closingCtaSecondary}</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[1376/768] rounded-2xl overflow-hidden border border-surface-border bg-white shadow-card">
                <Image
                  src="/images/Image1.jpg"
                  alt={homeUi.about.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {homeUi.quality.cards.map((cert) => (
                  <div
                    key={cert.code}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-surface-border"
                  >
                    <ShieldCheckIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                    <span className="text-xs font-bold text-primary-850 truncate">
                      {cert.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Band 2: Vision, Core Pillars & F&B Solution Visuals */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-surface-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-10 sm:pb-12 border-b border-surface-border">
            <div className="lg:col-span-5">
              <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-primary-850 tracking-tight leading-snug mb-3">
                {content.visionTitle}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {content.visionDesc}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-4">
              {applicationGallery.map((item) => (
                <figure
                  key={item.src}
                  className="group rounded-xl overflow-hidden border border-surface-border bg-surface-tint flex flex-col"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-white">
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      sizes="(max-width: 1024px) 50vw, 320px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 text-xs font-semibold text-primary-850 bg-white border-t border-surface-border">
                    {item.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 sm:grid-cols-2 ${
              content.pillars.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            } gap-4 sm:gap-5`}
          >
            {content.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-6 rounded-xl bg-surface-tint border border-surface-border border-t-2 border-t-primary-leaf flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-primary-leaf tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <CheckBadgeIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                  </div>
                  <h3 className="font-bold text-primary-850 text-base mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Band 3: Linked Growing Regions & Processing Infrastructure (Tinted Surface) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-surface-tint border-b border-surface-border">
        <Container>
          <SectionTitle
            badge={supply.badge}
            title={
              currentLang === 'vi'
                ? 'Vùng Trồng Liên Kết & Năng Lực Nhà Máy Chế Biến'
                : currentLang === 'zh'
                  ? '合作种植基地与深加工制造实力'
                  : 'Partner Growing Regions & Processing Capabilities'
            }
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {supplyMetrics.map((m) => (
              <div
                key={m.label}
                className="p-5 rounded-xl bg-white border border-surface-border shadow-soft"
              >
                <div className="text-2xl sm:text-3xl font-bold text-primary-850 tabular-nums tracking-tight mb-1">
                  {m.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-neutral-600">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-surface-border flex flex-col justify-between shadow-soft">
              <div>
                <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-200 text-primary-leaf flex items-center justify-center mb-4">
                  <GlobeTradeIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-primary-850 mb-2.5 leading-snug">
                  {supply.block1Title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {supply.block1Desc}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-surface-border flex flex-col justify-between shadow-soft">
              <div>
                <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-200 text-primary-leaf flex items-center justify-center mb-4">
                  <FactoryPlantIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-primary-850 mb-2.5 leading-snug">
                  {supply.block2Title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {supply.block2Desc}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Band 4: Strategic Partners & Verified Export Footprint */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-surface-border">
        <Container>
          <SectionTitle
            badge={content.networkBadge}
            title={content.networkTitle}
            subtitle={content.networkSubtitle}
          />

          <PartnerCarousel partners={content.partners} />

          {content.globalFootprint && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 border border-surface-border rounded-xl divide-y md:divide-y-0 md:divide-x divide-surface-border bg-surface-tint overflow-hidden">
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-primary-850 mb-3">
                  <GlobeTradeIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                  <span>{content.globalFootprint.marketsLabel}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {content.globalFootprint.markets.map((market) => (
                    <span
                      key={market}
                      className="px-3 py-1 rounded-md bg-white border border-surface-border text-xs font-semibold text-neutral-700"
                    >
                      {market}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-primary-850 mb-3">
                  <TradeFairIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                  <span>{content.globalFootprint.showsLabel}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {content.globalFootprint.shows.map((show) => (
                    <span
                      key={show}
                      className="px-3 py-1 rounded-md bg-white border border-surface-border text-xs font-semibold text-neutral-700"
                    >
                      {show}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Band 5: Why Choose Agrihub & Institutional Closing Banner */}
      <section className="py-12 sm:py-16 lg:py-20 bg-surface-tint">
        <Container>
          <SectionTitle
            badge={content.whyChooseBadge}
            title={content.whyChooseTitle}
            subtitle={content.whyChooseSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {content.whyChoosePillars.map((p) => (
              <div
                key={p.title}
                className="p-6 sm:p-7 rounded-xl border border-surface-border flex flex-col justify-between bg-white shadow-soft"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-surface-border/70">
                    <span className="w-9 h-9 rounded-lg bg-surface-tint border border-surface-border flex items-center justify-center text-primary-leaf shrink-0">
                      <WhyChooseIcon iconKey={p.iconKey} className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold text-primary-leaf tabular-nums">
                      {p.metric}
                    </span>
                  </div>

                  <h3 className="font-bold text-primary-850 text-base sm:text-lg mb-2 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Closing Institutional Statement */}
          <div className="bg-primary-900 text-white rounded-2xl p-6 sm:p-10 mt-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-accent-goldLight border-l-2 border-accent-mango pl-2.5">
                {content.closingBadge}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug text-balance">
                {content.closingMotto}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <Button
                href={`/${currentLang}/contact`}
                variant="amber"
                size="md"
                className="w-full sm:w-auto"
              >
                <span>{content.closingCtaPrimary}</span>
              </Button>
              <Button
                href={`/${currentLang}/products`}
                variant="ghost"
                size="md"
                className="w-full sm:w-auto text-white border border-white/25 hover:bg-white/10"
              >
                <span>{content.closingCtaSecondary}</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
