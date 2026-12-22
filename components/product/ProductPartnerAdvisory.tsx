import React from 'react';
import Link from 'next/link';
import { PartnerPoint } from '@/lib/i18n/product-tech-types';
import { Locale, ProductDetailUiLabels } from '@/lib/i18n';
import Button from '@/components/Button';
import { ShieldCheckIcon } from '@/components/icons/B2bIcons';

interface ProductPartnerAdvisoryProps {
  currentLang: Locale;
  slug: string;
  title: string;
  intro: string;
  points: PartnerPoint[];
  ctaText: string;
  uiLabels?: ProductDetailUiLabels;
}

export default function ProductPartnerAdvisory({
  currentLang,
  slug,
  title,
  intro,
  points,
  ctaText,
  uiLabels,
}: ProductPartnerAdvisoryProps) {
  const specDossierNote =
    uiLabels?.specDossierNote || 'Hồ sơ SPEC & TDS cấp theo thỏa thuận';
  const certLinkLabel =
    uiLabels?.certLinkLabel ||
    'Hệ thống chứng nhận chất lượng (ISO 22000 · HACCP · FSSC 22000)';

  return (
    <section className="pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-surface-border">
      <div className="max-w-3xl mb-7">
        <span className="inline-block border-l-2 border-primary-leaf pl-2.5 text-xs font-semibold text-primary-leaf mb-2 tracking-wide">
          {currentLang === 'vi'
            ? 'Năng lực cung ứng & tư vấn B2B'
            : currentLang === 'zh'
              ? 'B2B 供应与技术支持'
              : 'B2B Supply & Advisory'}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight mb-2">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          {intro}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {points.map((point, index) => (
          <div
            key={index}
            className="p-5 rounded-xl bg-surface-tint border border-surface-border border-t-2 border-t-primary-leaf flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold text-primary-leaf tabular-nums mb-2">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="text-sm sm:text-base font-bold text-primary-850 mb-1.5 leading-snug">
                {point.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {point.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-primary-900 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex-1 space-y-3">
          <p className="text-xs sm:text-sm text-primary-50/95 leading-relaxed max-w-2xl">
            {ctaText}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-white">
            <span className="inline-flex items-center gap-1.5 text-accent-goldLight">
              <ShieldCheckIcon className="w-4 h-4 shrink-0" />
              <span>{specDossierNote}</span>
            </span>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href={`/${currentLang}/quality-certifications`}
              className="text-white underline decoration-white/50 hover:decoration-white transition-colors"
            >
              {certLinkLabel}
            </Link>
          </div>
        </div>

        <div className="shrink-0 w-full md:w-auto">
          <Button
            href={`/${currentLang}/contact?product=${slug}&type=quote`}
            variant="amber"
            size="md"
            className="w-full md:w-auto"
          >
            {currentLang === 'vi'
              ? 'Liên hệ nhận báo giá & TDS'
              : currentLang === 'zh'
                ? '联系获取报价与TDS'
                : 'Inquire for Quote & TDS'}
          </Button>
        </div>
      </div>
    </section>
  );
}
