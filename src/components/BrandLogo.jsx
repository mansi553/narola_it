import React from 'react';

export function NarolaLogoMark({ className = 'w-10 h-10', glow = false }) {
  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {glow && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#168BFF]/35 blur-md"
        />
      )}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full"
        aria-label="Narola Infotech Emblem"
      >
        <defs>
          <linearGradient id="narolaOuterArc" x1="20" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#087CF0" />
            <stop offset="48%" stopColor="#168BFF" />
            <stop offset="100%" stopColor="#B8E2FF" />
          </linearGradient>
          <linearGradient id="narolaInnerCrest" x1="18" y1="22" x2="78" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#168BFF" />
            <stop offset="55%" stopColor="#087CF0" />
            <stop offset="100%" stopColor="#0459B8" />
          </linearGradient>
          <linearGradient id="narolaRingStroke" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8E2FF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#087CF0" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Subtle outer circular frame inspired by the uploaded brand emblem */}
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="#FFFFFF"
          fillOpacity="0.96"
          stroke="url(#narolaRingStroke)"
          strokeWidth="1.75"
        />

        {/* Sweeping outer sky-to-electric blue crescent */}
        <path
          d="M36 22.5C50.5 14.5 70 16 84 27.5C99.5 40.2 104 63.5 94 81.5C83.5 100.3 59.5 108 39.5 99.5C27.5 94.4 19.5 83.2 17.5 70.5C25.5 85.2 44.5 91.2 61.5 84.5C77.5 78.2 86.2 60.8 81.2 44C76.5 28.2 59.8 19.5 43.2 23.2L36 22.5Z"
          fill="url(#narolaOuterArc)"
        />

        {/* Primary inner electric-blue crest with sharp forward fin */}
        <path
          d="M27.5 20.5C37.5 16.5 51.5 17.8 61.8 24.5C47.5 24.5 38.2 31.8 35.5 42.5C31.8 57.2 41.2 74.2 57.2 79.2C64.5 81.5 72.5 80.5 79.2 76.8C69.5 89.2 52.2 94.8 36.8 89.2C19.8 83 11.2 63.8 17.5 46.2C20.6 37.5 26.8 30.8 34.5 26.5C30.8 24.2 28.5 22.2 27.5 20.5Z"
          fill="url(#narolaInnerCrest)"
        />

        {/* Crisp luminous white vortex core */}
        <circle cx="56" cy="59" r="17.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export function BrandLogo({ dark = false, size = 'md', showTagline = false }) {
  const sizes = {
    sm: { icon: 'w-8 h-8', title: 'text-base', sub: 'text-[9px]' },
    md: { icon: 'w-10 h-10', title: 'text-lg', sub: 'text-[10px]' },
    lg: { icon: 'w-12 h-12', title: 'text-xl', sub: 'text-[11px]' },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <NarolaLogoMark className={`${s.icon} transition-transform duration-500 group-hover:rotate-[18deg]`} glow={dark} />
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display font-extrabold tracking-tight ${s.title} ${
              dark ? 'text-white' : 'text-[#061B3A]'
            }`}
          >
            NAROLA
          </span>
          <span className={`font-display font-bold tracking-wider ${s.title} text-[#168BFF]`}>
            INFOTECH
          </span>
        </div>
        {showTagline && (
          <span
            className={`font-mono uppercase tracking-[0.22em] mt-1 ${s.sub} ${
              dark ? 'text-[#B8E2FF]/80' : 'text-[#087CF0]'
            }`}
          >
            Future Engineering
          </span>
        )}
      </div>
    </div>
  );
}
