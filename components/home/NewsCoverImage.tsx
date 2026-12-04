'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { GlobeTradeIcon } from '@/components/icons/B2bIcons';

interface NewsCoverImageProps {
  src?: string | null;
  alt: string;
  category: string;
  brandLabel: string;
  sizes?: string;
  className?: string;
}

function hasPureWhiteCorners(img: HTMLImageElement): boolean {
  try {
    if (!img.naturalWidth || !img.naturalHeight) return false;
    const canvas = document.createElement('canvas');
    const size = 16;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    ctx.drawImage(img, 0, 0, size, size);
    const points = [
      [0, 0],
      [size - 1, 0],
      [0, size - 1],
      [size - 1, size - 1],
    ];
    return points.every(([x, y]) => {
      const [r, g, b, a] = ctx.getImageData(x, y, 1, 1).data;
      if (a < 15) return true;
      return r >= 248 && g >= 248 && b >= 248;
    });
  } catch {
    return false;
  }
}

export default function NewsCoverImage({
  src,
  alt,
  category,
  brandLabel,
  sizes = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px',
  className = '',
}: NewsCoverImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const [isWhiteStudioGraphic, setIsWhiteStudioGraphic] = useState(false);

  useEffect(() => {
    setImgError(false);
    setIsWhiteStudioGraphic(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      if (hasPureWhiteCorners(el)) {
        setIsWhiteStudioGraphic(true);
      }
    }
  }, [src]);

  if (src && !imgError) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-white ${className}`}
      >
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className={`transition-transform duration-300 group-hover:scale-[1.02] ${
            isWhiteStudioGraphic ? 'object-contain p-3 sm:p-4' : 'object-cover'
          }`}
          onLoad={(e) => {
            if (hasPureWhiteCorners(e.currentTarget)) {
              setIsWhiteStudioGraphic(true);
            }
          }}
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-surface-muted/70 flex flex-col justify-between p-5 sm:p-6 select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary-850">
          <span
            className="w-1.5 h-1.5 rounded-full bg-primary-leaf shrink-0"
            aria-hidden="true"
          />
          <span>{brandLabel}</span>
        </span>
        <div className="w-8 h-8 rounded-lg bg-white border border-surface-border flex items-center justify-center text-primary-leaf shrink-0">
          <GlobeTradeIcon className="w-4 h-4" />
        </div>
      </div>

      <div className="bg-white/90 border border-surface-border rounded-lg px-4 py-3">
        <div className="text-[11px] font-semibold text-primary-leaf mb-1">
          {category}
        </div>
        <div className="text-xs sm:text-sm font-bold text-primary-850 line-clamp-2 leading-snug">
          {alt}
        </div>
      </div>
    </div>
  );
}
