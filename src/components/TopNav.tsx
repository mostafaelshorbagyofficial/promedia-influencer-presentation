import { useState } from 'react';
import { Clock, Globe, List, X } from 'lucide-react';
import { BrandLogoSlot } from './BrandLogoSlot';
import type { Language, PresentationContent } from '../data/content';

interface TopNavProps {
  lang: Language;
  content: PresentationContent;
  elapsedTime: string;
  progress: number;
  activeIndex: number;
  onToggleLanguage: () => void;
  onJumpToSection: (id: string) => void;
}

export function TopNav({
  lang,
  content,
  elapsedTime,
  progress,
  activeIndex,
  onToggleLanguage,
  onJumpToSection,
}: TopNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const currentMeta = content.sectionsMeta[activeIndex] ?? content.sectionsMeta[0];

  const handleSelectSection = (id: string) => {
    setDrawerOpen(false);
    onJumpToSection(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070B14]/92 backdrop-blur-md safe-pt">
        <div className="mx-auto flex h-[64px] sm:h-[68px] max-w-[1440px] items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6 lg:px-10">
          {/* Brand + Title */}
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onJumpToSection('section-01')}
              className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
              aria-label="ProMedia"
            >
              <BrandLogoSlot variant="nav" />
            </button>
            <span className="hidden h-5 w-[1px] bg-white/15 md:inline-block" />
            <span className="hidden truncate text-xs font-medium tracking-wide text-slate-300 md:inline-block">
              {content.meta.presentationLabel}
            </span>
          </div>

          {/* Center Section Indicator Button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex min-w-0 max-w-[110px] sm:max-w-[260px] items-center gap-1.5 sm:gap-2 rounded-[10px] border border-white/10 bg-white/[0.04] px-2.5 sm:px-3.5 py-1.5 text-xs transition-colors hover:border-[#C8A45D]/50 hover:bg-white/[0.07]"
            aria-label={content.meta.sectionsIndexLabel}
          >
            <List className="h-3.5 w-3.5 shrink-0 text-[#DFC286]" />
            <span className="font-mono text-[11px] font-semibold text-[#DFC286] tabular-nums shrink-0">
              {currentMeta.number}/23
            </span>
            <span className="hidden sm:inline-block truncate text-slate-200">
              {currentMeta.shortTitle}
            </span>
          </button>

          {/* Right Controls: Live Timer + Language Switcher */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Persistent Live Timer */}
            <div
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] sm:text-xs font-mono text-slate-200 tabular-nums"
              title={content.meta.timerLabel}
              aria-label={`${content.meta.timerLabel}: ${elapsedTime}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D] animate-pulse" />
              <Clock className="hidden sm:inline-block h-3.5 w-3.5 text-[#C8A45D]" />
              <span>{elapsedTime}</span>
            </div>

            {/* Instant AR / EN Language Switcher */}
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[10px] border border-[#C8A45D]/55 bg-[#C8A45D]/15 px-3 py-1.5 text-xs font-bold text-[#F7F5F0] transition-colors hover:bg-[#C8A45D] hover:text-[#070B14] active:scale-[0.98]"
              aria-label={
                lang === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'
              }
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span>{content.meta.switchLangLabel}</span>
            </button>
          </div>
        </div>

        {/* Overall Scroll Progress Bar */}
        <div className="h-[2px] w-full bg-white/5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#C8A45D] via-[#E5C98B] to-[#C8A45D] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Sections Index Drawer (Optional Navigation Shortcut) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[60] flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={content.meta.sectionsIndexLabel}
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-s border-white/10 bg-[#0B1120] text-white shadow-2xl safe-pt safe-pb"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#DFC286] uppercase">
                  PROMEDIA
                </p>
                <h2 className="font-display text-lg font-bold text-white">
                  {content.meta.sectionsIndexLabel}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/15 text-slate-300 transition-colors hover:border-[#C8A45D] hover:text-white"
                aria-label={content.meta.closeIndexLabel}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-1">
                {content.sectionsMeta.map((sec, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectSection(sec.id)}
                        className={`flex w-full items-center gap-3.5 rounded-[10px] px-3.5 py-3 text-start transition-colors ${
                          isActive
                            ? 'border-s-2 border-[#C8A45D] bg-[#C8A45D]/12 text-white'
                            : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-[#DFC286] font-bold' : 'text-slate-500'
                          }`}
                        >
                          {sec.number}
                        </span>
                        <span className="text-sm font-medium">{sec.shortTitle}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
