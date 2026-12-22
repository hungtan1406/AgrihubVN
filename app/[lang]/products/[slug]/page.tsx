import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  Locale,
  getDictionary,
  isValidLocale,
  defaultLocale,
  getProductDetailPageTranslations,
  getProductDetailUiLabels,
  getIngredients,
  resolveProductTechDetail,
  localizeProductName,
  hasVietnameseChars,
} from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import Container from '@/components/Container';
import Button from '@/components/Button';
import {
  ProductHeroSection,
  ProductProcessStepper,
  ProductValueGrid,
  ProductApplicationsMatrix,
  ProductLogisticsStrip,
  ProductPartnerAdvisory,
  ProductTechnicalFaq,
} from '@/components/product';
import {
  getAllProductSlugs,
  getProductBySlug,
  getProducts,
} from '@/lib/wordpress';
import { buildSelectableProducts } from '@/lib/sample-catalog';

export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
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
  const product = await getProductBySlug(slug, currentLang);
  const localizedIngredients = getIngredients(currentLang);
  const matchedIngredient = localizedIngredients.find((ing) => ing.id === slug);
  const rawName = product?.name || matchedIngredient?.name || slug.replace(/-/g, ' ');
  const productName =
    currentLang !== 'vi' && hasVietnameseChars(rawName)
      ? matchedIngredient?.name ||
        localizeProductName({
          viName: rawName,
          slug,
          lang: currentLang,
          categoryGroup: product?.categoryGroup || matchedIngredient?.category,
        })
      : rawName;

  return buildPageMetadata({
    lang: currentLang,
    pathname: `/products/${slug}`,
    title: `${productName} | TDS & Specification`,
    description: `${dict.pages.productDetail.subtitle} - ${productName}`,
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const [dict, product, allProducts] = await Promise.all([
    getDictionary(currentLang),
    getProductBySlug(slug, currentLang),
    getProducts(currentLang),
  ]);
  const t = getProductDetailPageTranslations(currentLang);
  const uiLabels = getProductDetailUiLabels(currentLang);
  const localizedIngredients = getIngredients(currentLang);
  const selectableProducts = buildSelectableProducts(
    allProducts,
    localizedIngredients,
    currentLang,
  );
  const matchedIngredient = localizedIngredients.find((ing) => ing.id === slug);

  if (!product && !matchedIngredient) {
    notFound();
  }

  const wpContentPlain = (product?.content || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
  const candidateWpSpecs = (product?.specs || '').trim();
  const isGenericWpSpecs =
    !candidateWpSpecs ||
    candidateWpSpecs.includes('|') ||
    candidateWpSpecs.toLowerCase().includes('tiêu chuẩn xuất khẩu b2b') ||
    candidateWpSpecs.toLowerCase().includes('export b2b standard specification') ||
    candidateWpSpecs.toLowerCase().includes('国际出口 b2b 工业级技术标准');
  const rawSpecs = !isGenericWpSpecs
    ? candidateWpSpecs
    : wpContentPlain &&
        (currentLang === 'vi' || !hasVietnameseChars(wpContentPlain))
      ? wpContentPlain
      : matchedIngredient?.specs && !matchedIngredient.specs.includes('|')
        ? matchedIngredient.specs
        : '';
  const cleanSpecs = rawSpecs.replace(/Tiêu chuẩn xuất khẩu B2B/gi, '').trim();

  const rawDetailName = product?.name || matchedIngredient?.name || slug.replace(/-/g, ' ');
  const localizedProductName =
    currentLang !== 'vi' && hasVietnameseChars(rawDetailName)
      ? matchedIngredient?.name ||
        localizeProductName({
          viName: rawDetailName,
          slug,
          lang: currentLang,
          categoryGroup: product?.categoryGroup || matchedIngredient?.category,
        })
      : rawDetailName;

  const techDetail = resolveProductTechDetail(slug, currentLang, {
    name: localizedProductName,
    category: matchedIngredient?.categoryName || product?.category,
    processingMethod: product?.processingMethod,
    categoryGroup: product?.categoryGroup || matchedIngredient?.category,
    specs: cleanSpecs,
    packaging: product?.packaging || matchedIngredient?.packaging,
    storage: product?.storage || matchedIngredient?.storage,
    shelfLife: product?.shelfLife || matchedIngredient?.shelfLife,
    image: product?.image || matchedIngredient?.image,
  });

  const displayTitle = techDetail.displayName || localizedProductName;

  return (
    <div className="py-8 sm:py-12 bg-white">
      <Container>
        {/* Navigation Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600 flex-wrap">
            <li>
              <Link href={`/${currentLang}`} className="hover:text-primary-leaf transition-colors">
                {dict.nav.home}
              </Link>
            </li>
            <li aria-hidden="true" className="text-neutral-400">
              /
            </li>
            <li>
              <Link href={`/${currentLang}/products`} className="hover:text-primary-leaf transition-colors">
                {dict.nav.products}
              </Link>
            </li>
            <li aria-hidden="true" className="text-neutral-400">
              /
            </li>
            <li
              className="text-primary-850 font-semibold truncate max-w-[240px] sm:max-w-none"
              aria-current="page"
            >
              {displayTitle}
            </li>
          </ol>
        </nav>

        <ProductHeroSection
          currentLang={currentLang}
          slug={slug}
          productName={displayTitle}
          vietnameseName={techDetail.vietnameseName}
          englishName={techDetail.englishName}
          typeBadge={techDetail.typeBadge}
          technologyType={techDetail.technologyType}
          italicIntro={techDetail.italicIntro}
          image={techDetail.image}
          imageAlt={techDetail.imageAlt}
          highlights={techDetail.highlights}
          pdfUrl={product?.pdfUrl}
          availableProducts={selectableProducts}
          specimenFallbackLabel={uiLabels.specimenFallback}
          btnQuoteText={
            t.btnQuoteText ||
            (currentLang === 'vi'
              ? 'Nhận báo giá B2B'
              : currentLang === 'zh'
                ? '获取 B2B 报价'
                : 'Request B2B Quote')
          }
          btnSampleText={
            t.btnSampleText ||
            (currentLang === 'vi'
              ? 'Nhận mẫu thử R&D'
              : currentLang === 'zh'
                ? '申请研发打样'
                : 'Request R&D Sample')
          }
          btnConsultText={
            currentLang === 'vi'
              ? 'Liên hệ tư vấn kỹ thuật'
              : currentLang === 'zh'
                ? '技术应用咨询'
                : 'Technical Consultation'
          }
        />

        <ProductProcessStepper
          title={techDetail.processTitle}
          intro={techDetail.processIntro}
          steps={techDetail.processSteps}
          technologyType={techDetail.technologyType}
          uiLabels={uiLabels}
        />

        <ProductValueGrid
          title={techDetail.whyChooseTitle}
          intro={techDetail.whyChooseIntro}
          benefits={techDetail.benefits}
        />

        <ProductApplicationsMatrix
          title={techDetail.applicationsTitle}
          groups={techDetail.applicationGroups}
          noticeLabel={uiLabels.techNoticeLabel}
          noticeText={uiLabels.techNoticeBody}
        />

        <ProductLogisticsStrip
          title={techDetail.packagingStorageTitle}
          specs={techDetail.packagingStorage}
          labels={{
            packaging:
              t.colPackaging ||
              (currentLang === 'vi'
                ? 'Quy cách đóng gói'
                : currentLang === 'zh'
                  ? '包装规格'
                  : 'Packaging Standard'),
            shelfLife:
              t.colShelfLife ||
              (currentLang === 'vi'
                ? 'Hạn sử dụng'
                : currentLang === 'zh'
                  ? '保质期限'
                  : 'Shelf Life'),
            storage:
              t.colStorage ||
              (currentLang === 'vi'
                ? 'Hướng dẫn bảo quản'
                : currentLang === 'zh'
                  ? '储存指引'
                  : 'Storage Conditions'),
          }}
          uiLabels={uiLabels}
        />

        <ProductPartnerAdvisory
          currentLang={currentLang}
          slug={slug}
          title={techDetail.partnerTitle}
          intro={techDetail.partnerIntro}
          points={techDetail.partnerPoints}
          ctaText={techDetail.partnerCtaText}
          uiLabels={uiLabels}
        />

        <ProductTechnicalFaq
          title={techDetail.faqTitle}
          faqs={techDetail.faqs}
          uiLabels={uiLabels}
        />

        <div className="pt-8 mt-4 border-t border-surface-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <Button href={`/${currentLang}/products`} variant="pill" size="md">
            {t.btnBackCatalog}
          </Button>

          <Button
            href={`/${currentLang}/contact?product=${slug}&type=quote`}
            variant="amber"
            size="md"
          >
            {currentLang === 'vi'
              ? 'Gửi yêu cầu báo giá ngay'
              : currentLang === 'zh'
                ? '立即发送询价'
                : 'Send RFQ Inquiry'}
          </Button>
        </div>
      </Container>
    </div>
  );
}
