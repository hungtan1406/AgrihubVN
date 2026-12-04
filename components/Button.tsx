import React from 'react';
import Link from 'next/link';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'pill' | 'outline' | 'ghost' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-lg active:scale-[0.99]';

  const variants = {
    // Secondary B2B Action: Fresh Bright Leaf Green (#368E42)
    primary:
      'bg-primary-leaf hover:bg-primary-leafHover text-white shadow-sm focus-visible:ring-primary-leaf',
    // Vibrant Forest Green (#1B5E2E)
    secondary:
      'bg-primary-850 hover:bg-primary-900 text-white shadow-sm focus-visible:ring-primary-850',
    // Light Botanical Tint Button (airy & fresh instead of dull grey)
    pill:
      'bg-primary-50 hover:bg-primary-100 text-primary-850 border border-primary-200/90 focus-visible:ring-primary-leaf',
    // Crisp Botanical Green Outline
    outline:
      'border border-primary-leaf text-primary-850 hover:bg-primary-leaf hover:text-white focus-visible:ring-primary-leaf bg-white',
    // Ghost
    ghost:
      'text-primary-850 hover:bg-primary-50 focus-visible:ring-primary-leaf bg-transparent',
    // Primary Conversion CTA: Warm Amber with dark green text (WCAG AAA contrast)
    amber:
      'bg-accent-mango hover:bg-accent-mangoHover text-primary-950 font-bold shadow-sm focus-visible:ring-accent-mango',
  };

  const sizes = {
    sm: 'min-h-[40px] text-xs px-4 py-2 gap-1.5',
    md: 'min-h-[44px] text-sm px-5 py-2.5 gap-2',
    lg: 'min-h-[48px] text-base px-7 py-3 gap-2.5',
  };

  const widthStyle = fullWidth ? 'w-full' : '';
  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
