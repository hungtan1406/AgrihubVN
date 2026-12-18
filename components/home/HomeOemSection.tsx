import React from 'react';
import Image from 'next/image';
import Container from '@/components/Container';
import SectionTitle from '@/components/SectionTitle';
import Button from '@/components/Button';
import { Dictionary, getHomePageUi } from '@/lib/i18n';

interface HomeOemSectionProps {
  dict: Dictionary;
  ui: ReturnType<typeof getHomePageUi>;
}

export default function HomeOemSection({ dict, ui }: HomeOemSectionProps) {
  return (
    <section
      id="oem-odm"
      className="bg-white py-14 sm:py-16 lg:py-20 border-b border-surface-border scroll-mt-24"
    >
      <Container>
        <SectionTitle
          badge={dict.pages.home.supplyBadge}
          title={dict.pages.home.supplyTitle}
          subtitle={dict.pages.home.supplySubtitle}
        />

        {/* 3 Sequential Supply Chain & Processing Stages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {ui.oem.pillars.map((pillar, idx) => {
            const stageNum = String(idx + 1).padStart(2, '0');
            return (
              <div key={idx} className="flex flex-col group">
                <div className="relative w-full aspect-[4/3] rounded-xl bg-surface-tint border border-surface-border overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="pt-4 mt-1 border-t border-surface-border/80 flex items-baseline gap-3">
                  <span className="text-xs font-bold text-primary-leaf tabular-nums shrink-0">
                    {stageNum}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-primary-850 tracking-tight">
                    {pillar.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Architectural OEM/ODM & R&D Callout Strip */}
        <div className="mt-10 sm:mt-12 bg-surface-tint rounded-xl p-6 sm:p-8 lg:p-9 border border-surface-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-semibold text-primary-leaf border-l-2 border-primary-leaf pl-2.5">
              {dict.pages.home.oemBadge}
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-primary-850">
              {dict.pages.home.oemTitle}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              {dict.pages.home.oemSubtitle}
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <Button
              href="?type=oem#bao-gia"
              variant="amber"
              size="md"
              className="w-full md:w-auto"
            >
              <span>{ui.oem.ctaBtn}</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
