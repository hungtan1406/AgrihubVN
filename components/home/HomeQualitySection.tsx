import React from 'react';
import Image from 'next/image';
import Container from '@/components/Container';
import SectionTitle from '@/components/SectionTitle';
import { CheckBadgeIcon } from '@/components/icons/B2bIcons';
import { Dictionary, getHomePageUi } from '@/lib/i18n';

interface HomeQualitySectionProps {
  dict: Dictionary;
  ui: ReturnType<typeof getHomePageUi>;
}

export default function HomeQualitySection({
  dict,
  ui,
}: HomeQualitySectionProps) {
  return (
    <section
      id="chat-luong"
      className="bg-white py-14 sm:py-16 lg:py-20 border-b border-surface-border scroll-mt-24"
    >
      <Container>
        <SectionTitle
          badge={dict.pages.home.qualityBadge}
          title={dict.pages.home.qualityTitle}
          subtitle={dict.pages.home.qualitySubtitle}
        />

        {/* Unified 3-Column Institutional Accreditation Grid */}
        <div className="border border-surface-border rounded-xl bg-white divide-y md:divide-y-0 md:divide-x divide-surface-border grid grid-cols-1 md:grid-cols-3 overflow-hidden">
          {ui.quality.cards.map((c) => {
            const isFssc = c.code.toUpperCase().includes('FSSC');

            return (
              <div
                key={c.code}
                className="p-6 sm:p-8 flex flex-col items-start justify-between h-full"
              >
                <div className="w-full">
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-20 h-20 rounded-xl bg-white border border-surface-border flex items-center justify-center overflow-hidden shrink-0">
                      <Image
                        src={c.logo}
                        alt={`${c.code} - ${c.title}`}
                        width={80}
                        height={80}
                        className={`w-full h-full object-contain mix-blend-multiply ${
                          isFssc ? 'scale-[1.28] p-0' : 'p-2'
                        }`}
                      />
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-tint border border-surface-border text-[11px] font-semibold text-primary-850">
                      <CheckBadgeIcon className="w-3.5 h-3.5 text-primary-leaf shrink-0" />
                      <span>{c.badge}</span>
                    </span>
                  </div>

                  <div className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight mb-1.5">
                    {c.code}
                  </div>
                  <h3 className="font-semibold text-sm sm:text-[15px] text-neutral-800 leading-snug mb-2">
                    {c.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {c.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mandatory Batch COA Verification Strip */}
        <div className="mt-6 bg-surface-tint border border-surface-border rounded-xl p-5 sm:p-7">
          <div className="text-xs sm:text-sm font-bold text-primary-850 mb-4 pb-3 border-b border-surface-border">
            {ui.quality.coaTitle}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-sm">
            <div>
              <strong className="block text-primary-850 font-semibold mb-1">
                {ui.quality.coaPhysical}
              </strong>
              <p className="text-neutral-600 leading-relaxed">
                {ui.quality.coaPhysicalDesc}
              </p>
            </div>
            <div>
              <strong className="block text-primary-850 font-semibold mb-1">
                {ui.quality.coaMicro}
              </strong>
              <p className="text-neutral-600 leading-relaxed">
                {ui.quality.coaMicroDesc}
              </p>
            </div>
            <div>
              <strong className="block text-primary-850 font-semibold mb-1">
                {ui.quality.coaResidue}
              </strong>
              <p className="text-neutral-600 leading-relaxed">
                {ui.quality.coaResidueDesc}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
