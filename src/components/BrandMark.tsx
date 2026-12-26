import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'md', className = '' }) => {
  const textClass =
    size === 'sm'
      ? 'text-base tracking-[0.14em]'
      : size === 'lg'
        ? 'text-2xl tracking-[0.16em]'
        : 'text-lg tracking-[0.14em]';

  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 28 : 21;

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center gap-2 font-display font-bold whitespace-nowrap shrink-0 select-none ${textClass} ${className}`}
    >
      <span className="text-white">TED</span>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M6 6L14.2 16L6 26"
          stroke="url(#tedxGradA)"
          strokeWidth="3.6"
          strokeLinecap="square"
        />
        <path
          d="M26 6L17.8 16L26 26"
          stroke="url(#tedxGradB)"
          strokeWidth="3.6"
          strokeLinecap="square"
        />
        <path
          d="M11 6L21 26"
          stroke="#38BDF8"
          strokeWidth="2.4"
          strokeLinecap="square"
          opacity="0.9"
        />
        <defs>
          <linearGradient id="tedxGradA" x1="6" y1="6" x2="16" y2="26" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="tedxGradB" x1="26" y1="6" x2="16" y2="26" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22D3EE" />
            <stop offset="1" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
      </svg>
      <span className="text-slate-100">QATAR</span>
    </span>
  );
};
