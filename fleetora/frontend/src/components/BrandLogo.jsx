import React from 'react';

export function BrandLogo({
  businessName = 'Marwa Star Transport',
  logoUrl = '/images/logo.png',
  size = 'md',
}) {
  const imgHeight =
    size === 'sm'
      ? 'h-10 sm:h-11'
      : size === 'lg'
        ? 'h-20 sm:h-24'
        : 'h-12 sm:h-14';

  if (logoUrl) {
    return (
      <div className="inline-flex shrink-0 items-center select-none">
        <img
          src={logoUrl}
          alt={businessName}
          className={`${imgHeight} w-auto max-w-[190px] object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:max-w-[240px]`}
        />
      </div>
    );
  }

  return (
    <div className="inline-flex min-w-0 items-center gap-2.5 select-none sm:gap-3">
      <svg
        width={size === 'sm' ? 30 : size === 'lg' ? 40 : 34}
        height={size === 'sm' ? 30 : size === 'lg' ? 40 : 34}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="40"
          height="40"
          rx="3"
          fill="#191F29"
          stroke="#D5A64A"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        <path d="M10 13H30L34 18V31H10V13Z" stroke="#D5A64A" strokeWidth="2" />
        <path d="M15 19H27" stroke="#F4F4F0" strokeWidth="2" strokeLinecap="square" />
        <path d="M15 23.5H23.5" stroke="#F4F4F0" strokeWidth="2" strokeLinecap="square" />
        <path d="M15 28H20" stroke="#D5A64A" strokeWidth="2" strokeLinecap="square" />
      </svg>
      <span className="truncate font-display text-xs font-bold uppercase tracking-[0.08em] text-[#F4F4F0] sm:text-base sm:tracking-[0.14em]">
        {businessName}
      </span>
    </div>
  );
}

export default BrandLogo;
