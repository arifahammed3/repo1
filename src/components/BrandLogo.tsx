import React from 'react';

interface BrandLogoProps {
  variant?: 'horizontal' | 'badge' | 'full' | 'mark';
  theme?: 'light' | 'dark';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  theme = 'light',
  className = '',
  size = 'md'
}) => {
  const isDark = theme === 'dark';
  const textColorGlows = isDark ? '#FFFFFF' : '#1E293B';
  const textColorSub = isDark ? '#94A3B8' : '#64748B';
  const textColorServices = isDark ? '#CBD5E1' : '#334155';
  const dividerColor = isDark ? '#334155' : '#E2E8F0';
  const gStrokeColor = isDark ? '#384764' : '#283548';

  // Sizing definitions
  const sizeStyles = {
    sm: { height: 32, markSize: 32, scale: 0.8 },
    md: { height: 44, markSize: 44, scale: 1 },
    lg: { height: 60, markSize: 60, scale: 1.3 },
    xl: { height: 90, markSize: 90, scale: 1.8 }
  }[size];

  // Standalone Mark SVG (The interlocking CG with snowflake, wave and glowing lightbulb)
  const renderEmblem = (width = 120, height = 100) => (
    <svg
      viewBox="0 0 160 130"
      width={width}
      height={height}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 overflow-visible"
    >
      <defs>
        {/* Blue C Gradient */}
        <linearGradient id="coolCBlueGrad" x1="15" y1="10" x2="95" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>

        {/* G Dark Charcoal Gradient */}
        <linearGradient id="glowsGDarkGrad" x1="75" y1="10" x2="145" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={gStrokeColor} />
          <stop offset="100%" stopColor={isDark ? '#475569' : '#0F172A'} />
        </linearGradient>

        {/* Glow Radial Gradient for Bulb */}
        <radialGradient id="bulbWarmGlow" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.85" />
          <stop offset="40%" stopColor="#FBBF24" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>

        {/* Bulb Glass Gradient */}
        <linearGradient id="bulbGlassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="40%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>

        {/* Wave Gradient */}
        <linearGradient id="waveCyanGrad" x1="40" y1="70" x2="105" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* 1. The 'C' Arc (Left Circle in Blue) */}
      <path
        d="M 80 20 A 48 48 0 1 0 78 114 C 74 114 62 108 55 98 C 45 84 45 46 56 32 C 63 23 72 20 80 20 Z"
        fill="url(#coolCBlueGrad)"
      />
      {/* Inner cutout for C to give hollow ring appearance */}
      <circle cx="56" cy="65" r="30" fill={isDark ? '#0B1329' : '#FFFFFF'} />

      {/* 2. Snowflake inside the C */}
      <g transform="translate(55, 60)" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round">
        {/* Main 6 spokes */}
        <line x1="0" y1="-18" x2="0" y2="18" />
        <line x1="-15.5" y1="-9" x2="15.5" y2="9" />
        <line x1="-15.5" y1="9" x2="15.5" y2="-9" />
        
        {/* Snowflake V branches */}
        {/* Top */}
        <path d="M -4 -12 L 0 -15 L 4 -12" fill="none" strokeWidth="1.8" />
        {/* Bottom */}
        <path d="M -4 12 L 0 15 L 4 12" fill="none" strokeWidth="1.8" />
        {/* Top Left */}
        <path d="M -11 -2 L -13 -7 L -8 -10" fill="none" strokeWidth="1.8" />
        {/* Bottom Right */}
        <path d="M 11 2 L 13 7 L 8 10" fill="none" strokeWidth="1.8" />
        {/* Bottom Left */}
        <path d="M -11 2 L -13 7 L -8 10" fill="none" strokeWidth="1.8" />
        {/* Top Right */}
        <path d="M 11 -2 L 13 -7 L 8 -10" fill="none" strokeWidth="1.8" />
        
        {/* Central crystal hub */}
        <circle cx="0" cy="0" r="2.5" fill="#0EA5E9" stroke="none" />
      </g>

      {/* 3. The 'G' Arc (Right Circle in Dark Slate) */}
      <path
        d="M 104 18 A 48 48 0 1 1 104 116 C 96 116 86 112 79 104 C 84 96 90 94 99 94 A 28 28 0 1 0 114 44 C 108 44 100 48 95 56 L 85 45 C 93 30 102 18 104 18 Z"
        fill="url(#glowsGDarkGrad)"
      />
      {/* Horizontal Bar of G */}
      <rect x="105" y="65" width="28" height="15" rx="3" fill="url(#glowsGDarkGrad)" />

      {/* 4. Dynamic Cool Waves crossing from bottom of C towards G */}
      <path
        d="M 40 86 C 55 86 65 72 82 72 C 95 72 104 82 118 84 C 104 89 92 82 82 82 C 67 82 58 96 40 86 Z"
        fill="url(#waveCyanGrad)"
      />
      <path
        d="M 46 95 C 60 95 70 81 87 81 C 99 81 108 90 120 90 C 107 96 97 91 87 91 C 73 91 63 103 46 95 Z"
        fill="#0EA5E9"
        opacity="0.8"
      />

      {/* 5. Hanging Bulb inside the G */}
      {/* Wire from top of G */}
      <line x1="106" y1="22" x2="106" y2="40" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
      {/* Bulb Socket Cap */}
      <rect x="101" y="38" width="10" height="6" rx="1.5" fill="#334155" />
      
      {/* Warm Ambient Glow Halo */}
      <circle cx="106" cy="56" r="24" fill="url(#bulbWarmGlow)" />
      
      {/* Incandescent Bulb Body */}
      <path
        d="M 102 44 C 98 47 96 52 96 57 C 96 64 100 68 106 68 C 112 68 116 64 116 57 C 116 52 114 47 110 44 Z"
        fill="url(#bulbGlassGrad)"
        stroke="#F59E0B"
        strokeWidth="1.2"
      />
      {/* Filament detail inside bulb */}
      <path
        d="M 103 52 L 105 48 L 107 48 L 109 52"
        fill="none"
        stroke="#B45309"
        strokeWidth="1"
      />
      <circle cx="106" cy="58" r="1.5" fill="#FFFFFF" />
    </svg>
  );

  // 1. Mark only
  if (variant === 'mark') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderEmblem(sizeStyles.markSize * 1.25, sizeStyles.markSize)}
      </div>
    );
  }

  // 2. Horizontal Navbar & Header Layout
  if (variant === 'horizontal') {
    return (
      <div className={`inline-flex items-center gap-2.5 sm:gap-3 text-left ${className}`}>
        {renderEmblem(sizeStyles.markSize * 1.2, sizeStyles.markSize)}
        
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight text-sky-600">
              Cool<span style={{ color: textColorGlows }}>Glows</span>
            </span>
            <span className="text-[9px] uppercase font-extrabold tracking-wider px-1.5 py-0.5 rounded bg-sky-100/90 text-sky-900 border border-sky-300/60 leading-none">
              Kolkata
            </span>
          </div>
          <span
            className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase mt-1 leading-none"
            style={{ color: textColorSub }}
          >
            AC Comfort & Lighting Solutions
          </span>
        </div>
      </div>
    );
  }

  // 3. Compact Badge Layout
  if (variant === 'badge') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {renderEmblem(130, 105)}
        <div className="mt-1">
          <span className="font-heading font-extrabold text-3xl tracking-tight text-sky-600">
            Cool<span style={{ color: textColorGlows }}>Glows</span>
          </span>
          <div className="flex items-center justify-center gap-2 my-1.5">
            <div className="h-[1px] w-6 bg-slate-300" />
            <span
              className="text-[10px] sm:text-xs font-bold tracking-widest uppercase"
              style={{ color: textColorSub }}
            >
              AC Comfort & Lighting Solutions
            </span>
            <div className="h-[1px] w-6 bg-slate-300" />
          </div>
        </div>
      </div>
    );
  }

  // 4. Full Official Brand Composition (With 6 Service Icons & Location Ribbon)
  return (
    <div className={`flex flex-col items-center text-center p-6 rounded-3xl ${isDark ? 'bg-slate-900/90 border border-slate-800' : 'bg-white border border-slate-200/90 shadow-lg'} ${className}`}>
      
      {/* CG Emblem */}
      <div className="mb-2">
        {renderEmblem(160, 130)}
      </div>

      {/* Main Wordmark */}
      <div className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-sky-600">
        Cool<span style={{ color: textColorGlows }}>Glows</span>
      </div>

      {/* Subtitle with horizontal accent rules */}
      <div className="w-full max-w-md flex items-center justify-center gap-3 my-2.5">
        <div className="h-[1.5px] flex-1 bg-slate-300 dark:bg-slate-700" />
        <span
          className="text-xs sm:text-sm font-extrabold tracking-[0.18em] uppercase whitespace-nowrap"
          style={{ color: textColorSub }}
        >
          AC Comfort & Lighting Solutions
        </span>
        <div className="h-[1.5px] flex-1 bg-slate-300 dark:bg-slate-700" />
      </div>

      {/* 6 Core Service Badges Row matching the brand image */}
      <div className="w-full max-w-2xl grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3 my-4 pt-2">
        
        {/* 1. AC Services */}
        <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
          <svg className="w-6 h-6 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="5" width="20" height="9" rx="2" />
            <path d="M6 18c0-1.5 1-2 2-2s2 .5 2 2" strokeWidth="1.5" />
            <path d="M11 18c0-1.5 1-2 2-2s2 .5 2 2" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="2.5" fill="#38BDF8" stroke="none" />
          </svg>
          <span className="text-[10px] font-extrabold uppercase mt-1.5 tracking-wider" style={{ color: textColorServices }}>
            AC Services
          </span>
        </div>

        {/* 2. Repair */}
        <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
          <svg className="w-6 h-6 text-slate-800 dark:text-slate-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </svg>
          <span className="text-[10px] font-extrabold uppercase mt-1.5 tracking-wider" style={{ color: textColorServices }}>
            Repair
          </span>
        </div>

        {/* 3. Installation */}
        <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
          <svg className="w-6 h-6 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="9.5" cy="12" r="4.5" />
            <line x1="17" y1="8" x2="19" y2="8" />
            <line x1="17" y1="12" x2="19" y2="12" />
            <line x1="17" y1="16" x2="19" y2="16" />
          </svg>
          <span className="text-[10px] font-extrabold uppercase mt-1.5 tracking-wider" style={{ color: textColorServices }}>
            Installation
          </span>
        </div>

        {/* 4. AMC */}
        <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
          <svg className="w-6 h-6 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="4" width="16" height="17" rx="2" />
            <path d="M9 2h6v4H9z" />
            <path d="m9 13 2 2 4-4" />
          </svg>
          <span className="text-[10px] font-extrabold uppercase mt-1.5 tracking-wider" style={{ color: textColorServices }}>
            AMC
          </span>
        </div>

        {/* 5. Signage */}
        <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
          <svg className="w-6 h-6 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="6" width="18" height="11" rx="2" />
            <path d="M12 2v2M7 3l1 2M17 3l-1 2M8 17l-2 4M16 17l2 4" />
            <text x="12" y="14" textAnchor="middle" fontSize="6" fontWeight="bold" fill="currentColor">LED</text>
          </svg>
          <span className="text-[10px] font-extrabold uppercase mt-1.5 tracking-wider" style={{ color: textColorServices }}>
            Signage
          </span>
        </div>

        {/* 6. Lighting */}
        <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
          <svg className="w-6 h-6 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v4" />
            <path d="M6 12c0-3.3 2.7-6 6-6s6 2.7 6 6H6z" fill="#F59E0B" fillOpacity="0.2" />
            <path d="M8 16l-2 3M12 16v3M16 16l2 3" />
          </svg>
          <span className="text-[10px] font-extrabold uppercase mt-1.5 tracking-wider" style={{ color: textColorServices }}>
            Lighting
          </span>
        </div>

      </div>

      {/* Kolkata, West Bengal Location Ribbon */}
      <div className="flex items-center justify-center gap-2 mt-2 w-full max-w-sm">
        <div className="h-[1px] flex-1 bg-slate-300 dark:bg-slate-700" />
        <div className="flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          <svg className="w-3.5 h-3.5 fill-sky-600" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
          </svg>
          <span>KOLKATA, WEST BENGAL</span>
        </div>
        <div className="h-[1px] flex-1 bg-slate-300 dark:bg-slate-700" />
      </div>

    </div>
  );
};
