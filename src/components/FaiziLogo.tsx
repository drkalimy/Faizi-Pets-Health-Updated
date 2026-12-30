import React from 'react';

interface LogoProps {
  variant?: 'horizontal' | 'emblem' | 'compact';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Official Faizi Pets Health Clinic logo (provided by the clinic):
 * circular red/blue cross with dog & cat, served as optimized WebP
 * with transparent corners. Text beside it keeps the name readable
 * at small header sizes.
 */
export const FaiziLogo: React.FC<LogoProps> = ({ variant = 'horizontal', className = '', size = 'md' }) => {
  const heightMap = { sm: 'h-9 w-9', md: 'h-11 w-11 sm:h-12 sm:w-12', lg: 'h-16 w-16', xl: 'h-24 w-24' };

  if (variant === 'emblem') {
    return (
      <img
        src="/logo.webp"
        alt="Faizi Pets Health Clinic logo"
        width={256}
        height={256}
        className={`${heightMap[size]} rounded-full object-contain drop-shadow-sm ${className}`}
      />
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo.webp"
        alt="Faizi Pets Health Clinic logo"
        width={256}
        height={256}
        className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-full bg-white object-contain shadow-sm"
      />
      <div className="flex flex-col justify-center">
        <span className="font-black text-[#92140C] text-lg sm:text-xl leading-none tracking-tight font-outfit">FAIZI PETS</span>
        <span className="font-extrabold text-[#0F2C59] text-xs sm:text-sm leading-tight tracking-wider uppercase">HEALTH CLINIC</span>
        {variant === 'horizontal' && (
          <span className="text-[10px] text-slate-500 font-medium hidden sm:block tracking-normal">Your Pet's Health, Our Priority</span>
        )}
      </div>
    </div>
  );
};
