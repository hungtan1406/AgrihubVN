import React from 'react';
import Image from 'next/image';
import { ApplicationGroup } from '@/lib/i18n/product-tech-types';
import {
  ApplicationCategoryIcon,
  InfoCircleIcon,
} from '@/components/icons/B2bIcons';

interface ProductApplicationsMatrixProps {
  title?: string;
  groups: ApplicationGroup[];
  noticeLabel?: string;
  noticeText?: string;
}

function resolveApplicationImage(group: ApplicationGroup): string {
  if (group.image) return group.image;

  const titleLower = (group.group || '').toLowerCase();
  const itemsLower = (group.items || '').toLowerCase();
  const combined = `${titleLower} ${itemsLower}`;

  if (
    titleLower.includes('ngũ cốc') ||
    titleLower.includes('cereal') ||
    titleLower.includes('snack bar') ||
    titleLower.includes('谷物') ||
    titleLower.includes('麦片') ||
    titleLower.includes('营养食品')
  ) {
    return '/images/applications/cereals.jpg';
  }

  if (
    titleLower.includes('đồ uống') ||
    titleLower.includes('beverage') ||
    titleLower.includes('drink') ||
    titleLower.includes('smoothie') ||
    titleLower.includes('饮品') ||
    titleLower.includes('果汁') ||
    titleLower.includes('饮料') ||
    titleLower.includes('茶饮')
  ) {
    return '/images/applications/beverages.jpg';
  }

  if (
    titleLower.includes('sữa') ||
    titleLower.includes('dairy') ||
    titleLower.includes('ice cream') ||
    titleLower.includes('乳品') ||
    titleLower.includes('乳制') ||
    titleLower.includes('冰淇淋') ||
    titleLower.includes('冷饮')
  ) {
    return '/images/applications/dairy.jpg';
  }

  if (
    titleLower.includes('sauce') ||
    titleLower.includes('glaze') ||
    titleLower.includes('jam') ||
    titleLower.includes('果酱') ||
    titleLower.includes('馅料') ||
    combined.includes('sốt trái cây') ||
    combined.includes('lớp phủ bánh') ||
    combined.includes('mứt')
  ) {
    return '/images/applications/sauces.jpg';
  }

  return '/images/applications/bakery.jpg';
}

export default function ProductApplicationsMatrix({
  title = 'Ứng dụng trong sản xuất F&B',
  groups,
  noticeLabel = 'Lưu ý kỹ thuật:',
  noticeText = 'Ứng dụng cần được đánh giá trên công thức thực tế của từng sản phẩm. AGRIHUB cung cấp mẫu thử R&D để khách hàng kiểm nghiệm độ ổn định và cảm quan trước khi sản xuất hàng loạt.',
}: ProductApplicationsMatrixProps) {
  return (
    <section className="pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-surface-border">
      <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight mb-6">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-5">
        {groups.map((group, index) => {
          const imgSrc = resolveApplicationImage(group);

          return (
            <article
              key={index}
              className="group rounded-xl border border-surface-border bg-white overflow-hidden flex flex-col shadow-soft"
            >
              <div className="relative w-full aspect-[4/3] bg-surface-tint border-b border-surface-border overflow-hidden">
                <Image
                  src={imgSrc}
                  alt={group.group}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-white/95 backdrop-blur-sm border border-surface-border flex items-center justify-center text-primary-leaf shadow-sm">
                  <ApplicationCategoryIcon
                    groupName={group.group}
                    className="w-5 h-5"
                  />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-bold text-primary-850 mb-1.5 leading-snug">
                  {group.group}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {group.items}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="px-4 py-3.5 rounded-xl bg-surface-tint border border-surface-border flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
        <InfoCircleIcon className="w-4 h-4 text-primary-leaf shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-primary-850 font-semibold">
            {noticeLabel}
          </strong>{' '}
          {noticeText}
        </p>
      </div>
    </section>
  );
}
