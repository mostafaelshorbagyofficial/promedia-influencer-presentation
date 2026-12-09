import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CreatorProfile, SocialLinkItem } from '../data/creators';
import type { Language } from '../data/content';

interface CreatorCardProps {
  creator: CreatorProfile;
  lang: Language;
  verifiedLabel: string;
  theme?: 'dark' | 'light';
  compact?: boolean;
}

function SocialGlyph({ platform }: { platform: SocialLinkItem['platform'] }) {
  if (platform === 'Facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (platform === 'Instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === 'TikTok') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (platform === 'YouTube') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return null;
}

export function CreatorCard({
  creator,
  lang,
  verifiedLabel,
  theme = 'dark',
  compact = false,
}: CreatorCardProps) {
  const [imgError, setImgError] = useState(false);
  const name = lang === 'ar' ? creator.nameAr : creator.nameEn;
  const specialty = lang === 'ar' ? creator.specialtyAr : creator.specialtyEn;
  const description = lang === 'ar' ? creator.descriptionAr : creator.descriptionEn;
  const initials = lang === 'ar' ? creator.initialsAr : creator.initialsEn;

  const isDark = theme === 'dark';
  const showPhoto = Boolean(creator.photo) && !imgError;

  const links: SocialLinkItem[] =
    creator.socialLinks && creator.socialLinks.length > 0
      ? creator.socialLinks
      : creator.socialUrl && creator.socialPlatform
        ? [{ platform: creator.socialPlatform, url: creator.socialUrl }]
        : [];

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[14px] border transition-colors duration-300 ${
        isDark
          ? 'border-white/10 bg-[#0F172A] hover:border-[#C8A45D]/55'
          : 'border-[#0D1321]/10 bg-white hover:border-[#C8A45D]/70 shadow-[0_8px_30px_rgba(7,11,20,0.04)]'
      }`}
    >
      {/* Portrait Frame — 4:5 editorial / 1:1 compact matches official channel avatars cleanly without head-cropping */}
      <div
        className={`relative w-full overflow-hidden ${
          compact ? 'aspect-square' : 'aspect-[4/5]'
        } ${isDark ? 'bg-[#0A101F]' : 'bg-[#0F172A]'}`}
      >
        {showPhoto ? (
          <>
            <img
              src={creator.photo}
              alt={name}
              width={480}
              height={compact ? 480 : 600}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              style={{ objectPosition: creator.photoPosition ?? 'center 20%' }}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070B14]/75 via-[#070B14]/15 to-transparent" />
          </>
        ) : (
          /* Editorial Branded Fallback (Only when no verified portrait is available) */
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F182D] via-[#0B1120] to-[#162038] p-5">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #C8A45D 1px, transparent 1px), linear-gradient(to bottom, #C8A45D 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <span className="pointer-events-none absolute top-3 start-3 h-3 w-3 border-t border-s border-[#C8A45D]/50" />
            <span className="pointer-events-none absolute bottom-3 end-3 h-3 w-3 border-b border-e border-[#C8A45D]/50" />

            <div className="relative z-10 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-xl sm:text-2xl font-bold text-[#DFC286] tracking-wide">
              {initials}
            </div>
            <span className="relative z-10 mt-3 text-[10px] font-semibold tracking-[0.24em] text-slate-400/80 uppercase">
              PROMEDIA NETWORK
            </span>
          </div>
        )}

        {/* Verified Social Badge(s) */}
        {links.length > 0 && (
          <div className="absolute top-2.5 end-2.5 z-20 flex flex-wrap justify-end gap-1.5">
            {links.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} — ${verifiedLabel} (${item.platform})`}
                className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-[#070B14]/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:border-[#C8A45D] hover:text-[#DFC286]"
              >
                <SocialGlyph platform={item.platform} />
                <span>{item.platform}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Info Footer */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h4
            className={`font-display text-base sm:text-lg font-bold leading-snug ${
              isDark ? 'text-white' : 'text-[#0D1321]'
            }`}
          >
            {name}
          </h4>
          <p
            className={`mt-1 text-xs sm:text-[13px] leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-[#526077]'
            }`}
          >
            {specialty}
          </p>
          {description && (
            <p
              className={`mt-2 text-xs leading-relaxed ${
                isDark ? 'text-slate-300/90' : 'text-[#475569]'
              }`}
            >
              {description}
            </p>
          )}
        </div>

        {links.length === 1 && (
          <a
            href={links[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              isDark
                ? 'text-[#DFC286] hover:text-white'
                : 'text-[#9A7A3A] hover:text-[#0D1321]'
            }`}
          >
            <span>{verifiedLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        )}

        {links.length > 1 && (
          <div className="mt-3.5 flex flex-wrap items-center gap-3">
            {links.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} — ${item.platform}`}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                  isDark
                    ? 'text-[#DFC286] hover:text-white'
                    : 'text-[#9A7A3A] hover:text-[#0D1321]'
                }`}
              >
                <SocialGlyph platform={item.platform} />
                <span>{item.platform}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
