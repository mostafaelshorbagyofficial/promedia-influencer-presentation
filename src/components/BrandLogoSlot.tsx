import { useState } from 'react';

/**
 * Official ProMedia Logo Asset.
 * Proportions and colors are preserved unmodified with object-contain.
 */
export const OFFICIAL_LOGO_PATH = '/assets/brand/promedia-logo.jpg';

interface BrandLogoSlotProps {
  variant: 'hero' | 'nav' | 'footer';
  noticeText?: string;
}

export function BrandLogoSlot({ variant, noticeText }: BrandLogoSlotProps) {
  const [logoLoaded, setLogoLoaded] = useState(true);

  if (logoLoaded) {
    if (variant === 'nav') {
      return (
        <div className="inline-flex items-center rounded-[10px] bg-white px-2.5 py-1 shadow-sm ring-1 ring-white/20">
          <img
            src={OFFICIAL_LOGO_PATH}
            alt="ProMedia Official Logo"
            onError={() => setLogoLoaded(false)}
            className="h-7 sm:h-8 w-auto object-contain select-none"
            decoding="async"
          />
        </div>
      );
    }

    if (variant === 'footer') {
      return (
        <div className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-4 sm:px-8 sm:py-5 shadow-2xl ring-1 ring-[#C8A45D]/40">
          <img
            src={OFFICIAL_LOGO_PATH}
            alt="ProMedia Official Logo"
            onError={() => setLogoLoaded(false)}
            className="h-16 sm:h-20 w-auto max-w-[240px] object-contain select-none"
            decoding="async"
          />
        </div>
      );
    }

    // Hero Cover Reveal — commanding, clean, unmodified proportions
    return (
      <div className="inline-flex items-center justify-center rounded-[20px] bg-white px-8 py-6 sm:px-12 sm:py-8 shadow-[0_24px_80px_rgba(0,0,0,0.55)] ring-1 ring-[#C8A45D]/45">
        <img
          src={OFFICIAL_LOGO_PATH}
          alt="ProMedia Official Logo"
          onError={() => setLogoLoaded(false)}
          className="h-28 sm:h-36 md:h-44 w-auto max-w-[78vw] sm:max-w-[420px] object-contain select-none"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    );
  }

  // Fallback only if asset file is ever removed
  if (variant === 'nav') {
    return (
      <div className="inline-flex items-center gap-2 select-none">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#C8A45D]/50 bg-[#C8A45D]/10 text-[11px] font-bold tracking-wider text-[#DFC286]">
          PM
        </span>
        <span className="hidden min-[430px]:inline-block text-xs sm:text-sm font-bold tracking-[0.16em] text-white uppercase">
          PROMEDIA
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#C8A45D]/40 bg-white/[0.025] px-10 py-8">
      <span className="text-4xl font-extrabold tracking-[0.26em] text-white uppercase">
        PROMEDIA
      </span>
      {noticeText && (
        <span className="mt-3 text-xs text-slate-400 text-center">
          {noticeText}
        </span>
      )}
    </div>
  );
}
