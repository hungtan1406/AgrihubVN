import React from 'react';
import Image from 'next/image';
import Container from '@/components/Container';
import Button from '@/components/Button';
import { Locale, getHomePageUi } from '@/lib/i18n';

interface HomeAboutSectionProps {
  currentLang: Locale;
  ui: ReturnType<typeof getHomePageUi>;
}

export default function HomeAboutSection({
  currentLang,
  ui,
}: HomeAboutSectionProps) {
  return (
    <section
      id="ve-agrihub"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-white border-b border-surface-border"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Documentary Ingredient / Facility Visual */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[1376/768] rounded-xl border border-surface-border overflow-hidden bg-surface-tint">
              <Image
                src="/images/Image1.jpg"
                alt={ui.about.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 500px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Verified Proof */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-block border-l-2 border-primary-leaf pl-2.5 text-xs font-semibold text-primary-leaf mb-2 tracking-wide">
                {ui.about.tag}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-primary-850 tracking-tight leading-[1.3]">
                {ui.about.title}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-[65ch]">
              {ui.about.desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 pb-2 border-t border-surface-border">
              <div className="border-l-2 border-primary-200 pl-3.5">
                <div className="text-sm font-bold text-primary-850">
                  {ui.about.qualityStat}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  HACCP · FSSC 22000 · ISO 22000
                </div>
              </div>
              <div className="border-l-2 border-primary-200 pl-3.5">
                <div className="text-sm font-bold text-primary-850">
                  {ui.about.originStat}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5 line-clamp-1">
                  {ui.about.fruitList}
                </div>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Button
                href={`/${currentLang}?type=sample#bao-gia`}
                variant="primary"
                size="md"
              >
                <span>{ui.about.quoteBtn}</span>
              </Button>
              <Button
                href={`/${currentLang}/about-us`}
                variant="outline"
                size="md"
              >
                <span>{ui.about.moreBtn}</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
