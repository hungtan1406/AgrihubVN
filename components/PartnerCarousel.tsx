import React from 'react';
import Image from 'next/image';

export interface PartnerItem {
  name: string;
  logo: string;
}

interface PartnerCarouselProps {
  partners: PartnerItem[];
}

export default function PartnerCarousel({ partners }: PartnerCarouselProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-surface-border rounded-xl overflow-hidden bg-white">
      {partners.map((partner) => (
        <div
          key={partner.name}
          title={partner.name}
          className="flex items-center justify-center bg-white p-5 sm:p-6 h-24 sm:h-28 border-r border-b border-surface-border"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src={partner.logo}
              alt={partner.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
              className="object-contain p-1"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
