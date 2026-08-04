import React from 'react';

interface LogoProps {
  variant?: 'horizontal' | 'emblem' | 'compact';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const FaiziLogo: React.FC<LogoProps> = ({ variant = 'horizontal', className = '', size = 'md' }) => {
  const heightMap = {
    sm: 'h-9',
    md: 'h-12',
    lg: 'h-16',
    xl: 'h-24'
  };

  if (variant === 'emblem') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 500 500" className={`${heightMap[size]} w-auto drop-shadow-sm`}>
          <defs>
            <path id="textArcLogo" d="M 85,250 A 165,165 0 1,1 415,250" fill="none" />
          </defs>
          <circle cx="250" cy="250" r="240" fill="#FAFAF9" />
          <circle cx="250" cy="250" r="230" fill="none" stroke="#92140C" strokeWidth="6" />
          <circle cx="250" cy="250" r="222" fill="none" stroke="#0F2C59" strokeWidth="4" />
          <circle cx="250" cy="250" r="215" fill="none" stroke="#92140C" strokeWidth="2" />

          <text fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif" fontSize="22" fontWeight="800" fill="#2E3A4A" letterSpacing="4">
            <textPath href="#textArcLogo" startOffset="50%" textAnchor="middle">HEALING HANDS FOR PETS</textPath>
          </text>

          <g transform="translate(170, 125)">
            <path d="M 50 0 H 110 V 50 H 160 V 110 H 110 V 160 H 50 V 110 H 0 V 50 H 50 Z" fill="#92140C" rx="12" />
            <path d="M 98 42 C 92 32, 75 35, 68 45 C 62 55, 65 70, 75 80 C 80 85, 88 95, 95 105 C 100 95, 115 80, 110 65 C 108 55, 102 48, 98 42 Z M 78 52 A 4 4 0 1 1 86 52 A 4 4 0 1 1 78 52 Z" fill="#FFFFFF" />
          </g>

          <text x="250" y="325" textAnchor="middle" fontFamily="'Outfit', sans-serif" fontSize="46" fontWeight="900" fill="#92140C" letterSpacing="2">FAIZI PETS</text>
          <text x="250" y="375" textAnchor="middle" fontFamily="'Outfit', sans-serif" fontSize="40" fontWeight="900" fill="#0F2C59" letterSpacing="3">HEALTH CLINIC</text>
          <text x="250" y="415" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="20" fontWeight="600" fill="#334155" letterSpacing="0.5">Your Pet's Health, Our Priority</text>
        </svg>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <div className="relative w-10 h-10 rounded-full bg-[#92140C] p-0.5 border-2 border-[#0F2C59] flex items-center justify-center shrink-0 shadow-sm">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path d="M 32 15 H 68 V 32 H 85 V 68 H 68 V 85 H 32 V 68 H 15 V 32 H 32 Z" fill="#FFFFFF" />
            <path d="M 50 35 C 44 28, 36 32, 34 38 C 30 46, 35 55, 42 62 C 46 66, 50 72, 54 78 C 58 72, 66 62, 64 52 C 62 44, 56 38, 50 35 Z" fill="#0F2C59" />
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="font-extrabold text-[#92140C] text-base leading-tight tracking-tight font-outfit">FAIZI PETS</span>
          <span className="font-bold text-[#0F2C59] text-xs leading-none tracking-wider uppercase">HEALTH CLINIC</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      {/* Icon Graphic */}
      <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FAFAF9] border-2 border-[#92140C] p-1 flex items-center justify-center shrink-0 shadow-sm">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="46" fill="none" stroke="#0F2C59" strokeWidth="3" />
          <path d="M 30 12 H 70 V 30 H 88 V 70 H 70 V 88 H 30 V 70 H 12 V 30 H 30 Z" fill="#92140C" rx="4" />
          <path d="M 60 28 C 52 20, 40 24, 38 32 C 34 42, 40 54, 48 62 C 52 66, 58 74, 62 82 C 66 74, 76 62, 72 48 C 70 38, 64 32, 60 28 Z" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Text Branding */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5">
          <span className="font-black text-[#92140C] text-lg sm:text-xl leading-none tracking-tight font-outfit">FAIZI PETS</span>
        </div>
        <span className="font-extrabold text-[#0F2C59] text-xs sm:text-sm leading-tight tracking-wider uppercase">HEALTH CLINIC</span>
        <span className="text-[10px] text-slate-500 font-medium hidden sm:block tracking-normal">Your Pet's Health, Our Priority</span>
      </div>
    </div>
  );
};
