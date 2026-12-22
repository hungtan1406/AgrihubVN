import React from 'react';

export interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
  subtitleClassName?: string;
  as?: 'h1' | 'h2' | 'h3';
  action?: React.ReactNode;
}

export default function SectionTitle({
  badge,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
  subtitleClassName = '',
  as: HeadingTag = 'h2',
  action,
}: SectionTitleProps) {
  const isCenter = align === 'center' && !action;

  const textBlock = (
    <div className={isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}>
      {badge && (
        <div
          className={`mb-2.5 text-xs font-semibold tracking-wide ${
            isCenter
              ? 'inline-flex items-center justify-center gap-2'
              : 'inline-flex items-center border-l-2 pl-2.5'
          } ${
            light
              ? 'text-accent-goldLight border-accent-mango'
              : 'text-primary-leaf border-primary-leaf'
          }`}
        >
          {isCenter && (
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary-leaf shrink-0"
              aria-hidden="true"
            />
          )}
          <span>{badge}</span>
        </div>
      )}
      <HeadingTag
        className={`text-2xl/[1.35] sm:text-3xl/[1.35] lg:text-[34px]/[1.35] font-bold tracking-normal text-balance ${
          light ? 'text-white' : 'text-primary-850'
        }`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
            isCenter ? 'text-center' : 'text-justify'
          } ${
            light ? 'text-primary-50/90' : 'text-neutral-600'
          } ${subtitleClassName}`.trim()}
        >
          {subtitle}
        </p>
      )}
    </div>
  );

  if (action) {
    return (
      <div
        className={`mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 ${className}`}
      >
        {textBlock}
        <div className="shrink-0 self-start md:self-auto">{action}</div>
      </div>
    );
  }

  return <div className={`mb-7 sm:mb-9 ${className}`}>{textBlock}</div>;
}
