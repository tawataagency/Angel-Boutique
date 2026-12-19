import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl && (
        <span
          className={`inline-flex items-center justify-center rounded-full bg-[#f6eee3] overflow-hidden shrink-0 ring-1 ${
            isLightText ? 'ring-white/25' : 'ring-[#1d0802]/15'
          } ${compact ? 'w-9 h-9' : 'w-11 h-11'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-[#f6eee3]' : 'text-[#1d0802]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-[#e7c4ae]' : 'text-[#4c2e20]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
