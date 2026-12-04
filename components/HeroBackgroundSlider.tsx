'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

export interface HeroSlide {
  src: string;
  alt: string;
}

interface HeroBackgroundSliderProps {
  slides: HeroSlide[];
  intervalMs?: number;
  controlsLabel?: string;
  slideLabelPrefix?: string;
}

export default function HeroBackgroundSlider({
  slides,
  intervalMs = 5500,
  controlsLabel = 'Hero background slides',
  slideLabelPrefix = 'Slide',
}: HeroBackgroundSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isDocVisible, setIsDocVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    setIsHydrated(true);
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    const onVisibility = () => {
      setIsDocVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (slides.length === 0) return;
      const wrapped = ((nextIdx % slides.length) + slides.length) % slides.length;
      setActiveIndex(wrapped);
    },
    [slides.length],
  );

  useEffect(() => {
    if (
      slides.length <= 1 ||
      isPaused ||
      !isInView ||
      !isDocVisible ||
      prefersReducedMotion
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    intervalMs,
    isDocVisible,
    isInView,
    isPaused,
    prefersReducedMotion,
    slides.length,
  ]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    if (
      !touch ||
      touchStartXRef.current === null ||
      touchStartYRef.current === null
    ) {
      return;
    }
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goToSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(activeIndex - 1);
    }
  };

  if (slides.length === 0) {
    return null;
  }

  return (
    <>
      <div
        ref={rootRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="absolute inset-0 z-[1]"
      >
        <div className="absolute inset-0 pointer-events-none bg-primary-950 overflow-hidden">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-[6000ms] ease-out motion-reduce:transition-none ${
                    isActive && !prefersReducedMotion
                      ? 'scale-[1.035]'
                      : 'scale-100'
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    preload={idx === 0}
                    loading={
                      idx === 0 ? undefined : isHydrated ? 'eager' : 'lazy'
                    }
                    className="object-cover object-right sm:object-center"
                    sizes="100vw"
                  />
                </div>
              </div>
            );
          })}

          {/* Rich directional dark scrim: crisp white typography on the left & bottom while preserving full product vibrancy on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
        </div>
      </div>

      {slides.length > 1 && (
        <div
          role="group"
          aria-label={controlsLabel}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
          className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`${slideLabelPrefix} ${idx + 1}/${slides.length}: ${slide.alt}`}
                aria-pressed={isActive}
                className="p-1.5 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-mango"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    isActive
                      ? 'w-5 bg-accent-mango'
                      : 'w-2 bg-white/60 hover:bg-white/90'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
