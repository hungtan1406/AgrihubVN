import React from 'react';

export interface IconProps {
  className?: string;
}

export function ShieldCheckIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.75L4.75 5.75v5.5c0 4.95 3.1 9.35 7.25 10.95 4.15-1.6 7.25-6 7.25-10.95v-5.5L12 2.75z" />
      <path d="M9 12.25l2 2 4.25-4.5" />
    </svg>
  );
}

export function ScaleValueIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v18" />
      <path d="M5 7h14" />
      <path d="M8 21h8" />
      <path d="M5 7l-2.5 5.5a2.5 2.5 0 0 0 5 0L5 7z" />
      <path d="M19 7l-2.5 5.5a2.5 2.5 0 0 0 5 0L19 7z" />
    </svg>
  );
}

export function ClockDispatchIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.75" />
      <path d="M12 7.25V12l3.25 2" />
    </svg>
  );
}

export function LabFlaskIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9.5 3.5h5" />
      <path d="M10.25 3.5v4.85L5.4 17.1A2.25 2.25 0 0 0 7.37 20.5h9.26a2.25 2.25 0 0 0 1.97-3.4l-4.85-8.75V3.5" />
      <path d="M7.5 14.5h9" />
    </svg>
  );
}

export function PackageDrumIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.25 7.5l-8.25-4.5-8.25 4.5v9l8.25 4.5 8.25-4.5v-9z" />
      <path d="M3.75 7.5L12 12l8.25-4.5" />
      <path d="M12 12v9" />
      <path d="M7.88 5.25l8.24 4.5" />
    </svg>
  );
}

export function ShelfLifeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.75" y="4.75" width="16.5" height="15.5" rx="2" />
      <path d="M8 3.25v3" />
      <path d="M16 3.25v3" />
      <path d="M3.75 9.25h16.5" />
      <path d="M12 12.75v3l2 1.25" />
    </svg>
  );
}

export function ThermometerSnowIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 13.8V5.25a2.25 2.25 0 0 0-4.5 0v8.55a4 4 0 1 0 4.5 0z" />
      <path d="M7.75 10.5v5.5" />
      <path d="M17.25 5v8" />
      <path d="M14.25 9h6" />
      <path d="M15.1 6.85l4.3 4.3" />
      <path d="M19.4 6.85l-4.3 4.3" />
    </svg>
  );
}

export function GlobeTradeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.75" />
      <path d="M3.5 12h17" />
      <path d="M12 3.25c2.3 2.35 3.6 5.45 3.6 8.75s-1.3 6.4-3.6 8.75c-2.3-2.35-3.6-5.45-3.6-8.75s1.3-6.4 3.6-8.75z" />
    </svg>
  );
}

export function TradeFairIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.75 20.25h16.5" />
      <path d="M5.25 20.25V8.5L12 4.25l6.75 4.25v11.75" />
      <path d="M9.25 20.25v-5.5h5.5v5.5" />
      <path d="M9 10.5h6" />
    </svg>
  );
}

export function HeadquartersIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 20.25h16" />
      <path d="M6 20.25V4.75a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15.5" />
      <path d="M9.5 8h1.5M13 8h1.5M9.5 11.5h1.5M13 11.5h1.5M10.25 20.25v-4h3.5v4" />
    </svg>
  );
}

export function FactoryPlantIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.75 20.25h16.5" />
      <path d="M4.75 20.25V9.5l5.25 3V9.5l5.25 3V5.75h4v14.5" />
      <path d="M8.5 16.25h2M13.5 16.25h2" />
    </svg>
  );
}

export function InfoCircleIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.75" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export function CheckBadgeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5.5 12.5l4 4 9-9" />
    </svg>
  );
}

export function ChevronDownIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function BeverageCupIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 8.5h10l-1.1 10.25a1.5 1.5 0 0 1-1.49 1.35H9.59a1.5 1.5 0 0 1-1.49-1.35L7 8.5z" />
      <path d="M5.75 8.5h12.5" />
      <path d="M12 8.5V4.75l2.75-1.25" />
    </svg>
  );
}

export function DairyDropIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3.5c3.5 4.2 5.75 7.25 5.75 10.5a5.75 5.75 0 1 1-11.5 0c0-3.25 2.25-6.3 5.75-10.5z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  );
}

export function BakeryGrainIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.75 15.5c0-4.2 3.25-7.25 7.25-7.25s7.25 3.05 7.25 7.25v2.25H4.75V15.5z" />
      <path d="M9.5 8.6v3.4M14.5 8.6v3.4" />
    </svg>
  );
}

export function CerealBowlIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.75 11.5h16.5a8.25 8.25 0 0 1-16.5 0z" />
      <path d="M8.5 19.75h7" />
      <path d="M7.5 8.5c.8-1.2 2.2-1.8 3.8-1.5M13 8c.9-1 2.4-1.3 3.7-.7" />
    </svg>
  );
}

export function SauceJarIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8.5 4.25h7v2.5h-7z" />
      <rect x="6.75" y="6.75" width="10.5" height="13.5" rx="2.25" />
      <path d="M9.5 12.5h5M9.5 15.5h3.5" />
    </svg>
  );
}

export function FoodPlateIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.25" />
      <circle cx="12" cy="12" r="4.5" />
    </svg>
  );
}

export type WhyChooseIconKey = 'quality' | 'value' | 'delivery' | 'advisory';

export function WhyChooseIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey: WhyChooseIconKey | string;
  className?: string;
}) {
  switch (iconKey) {
    case 'quality':
      return <ShieldCheckIcon className={className} />;
    case 'value':
      return <ScaleValueIcon className={className} />;
    case 'delivery':
      return <ClockDispatchIcon className={className} />;
    case 'advisory':
      return <LabFlaskIcon className={className} />;
    default:
      return <ShieldCheckIcon className={className} />;
  }
}

export function ApplicationCategoryIcon({
  groupName,
  className = 'w-5 h-5',
}: {
  groupName: string;
  className?: string;
}) {
  const lower = groupName.toLowerCase();
  if (lower.includes('đồ uống') || lower.includes('beverage') || lower.includes('drink') || lower.includes('饮品') || lower.includes('茶饮')) {
    return <BeverageCupIcon className={className} />;
  }
  if (lower.includes('sữa') || lower.includes('dairy') || lower.includes('乳品') || lower.includes('冰淇淋')) {
    return <DairyDropIcon className={className} />;
  }
  if (lower.includes('bánh') || lower.includes('bakery') || lower.includes('焙烤') || lower.includes('烘焙')) {
    return <BakeryGrainIcon className={className} />;
  }
  if (lower.includes('ngũ cốc') || lower.includes('cereal') || lower.includes('谷物')) {
    return <CerealBowlIcon className={className} />;
  }
  if (lower.includes('sốt') || lower.includes('sauce') || lower.includes('glaze') || lower.includes('果酱')) {
    return <SauceJarIcon className={className} />;
  }
  return <FoodPlateIcon className={className} />;
}
