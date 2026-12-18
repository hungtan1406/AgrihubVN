import React from 'react';
import HeroBackgroundSlider from '@/components/HeroBackgroundSlider';
import Container from '@/components/Container';
import Button from '@/components/Button';
import { Locale, Dictionary, getHomePageUi } from '@/lib/i18n';

interface HomeHeroProps {
  currentLang: Locale;
  dict: Dictionary;
  ui: ReturnType<typeof getHomePageUi>;
}

export default function HomeHero({ currentLang, dict, ui }: HomeHeroProps) {
  const taglineLines = ui.heroTagline
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section className="relative aspect-[4/5] min-h-[470px] sm:aspect-auto sm:min-h-[520px] lg:min-h-[580px] flex items-center overflow-hidden py-12 sm:py-16 lg:py-20 text-white bg-primary-950 border-b border-surface-border">
      <HeroBackgroundSlider
        slides={ui.heroSlider.slides}
        controlsLabel={ui.heroSlider.controlsLabel}
        slideLabelPrefix={ui.heroSlider.slideLabel}
      />

      <Container className="relative z-10 w-full pointer-events-none">
        <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-5 pointer-events-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1.5 text-white/95 text-xs sm:text-sm font-medium tracking-wide">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent-mango shrink-0"
            />
            <span>{dict.common.tagline}</span>
          </div>

          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-white drop-shadow-sm text-balance ${
              currentLang === 'zh' ? 'tracking-wide' : 'tracking-[-0.02em]'
            }`}
          >
            <span className="flex flex-col gap-1 leading-[1.15]">
              {taglineLines.map((line, idx) => (
                <span key={idx} className="block">
                  {line}
                </span>
              ))}
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed max-w-lg drop-shadow-sm">
            {dict.pages.home.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <Button
              href={`/${currentLang}?type=quote#bao-gia`}
              variant="amber"
              size="lg"
              className="w-full sm:w-auto justify-center shadow-md hover:-translate-y-0.5 transition-all duration-150 motion-reduce:transform-none"
            >
              <span>{dict.pages.home.heroCtaQuote}</span>
            </Button>

            <Button
              href={`/${currentLang}?type=sample#bao-gia`}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto justify-center shadow-md hover:-translate-y-0.5 transition-all duration-150 motion-reduce:transform-none"
            >
              <span>{dict.pages.home.heroCtaSample}</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
