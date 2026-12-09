import { ArrowDown, CheckCircle2, Compass, Layers, ShieldCheck, Sparkles, Target, Users } from 'lucide-react';
import { BrandLogoSlot } from '../components/BrandLogoSlot';
import { Reveal } from '../components/Reveal';
import type { Language, PresentationContent } from '../data/content';

interface SectionProps {
  lang: Language;
  content: PresentationContent;
  onStartPresentation: () => void;
}

export function OpeningAndStrategySections({
  lang,
  content,
  onStartPresentation,
}: SectionProps) {
  const isAr = lang === 'ar';

  return (
    <>
      {/* ============================================================
          SECTION 01 — COVER
      ============================================================ */}
      <section
        id="section-01"
        className="relative flex min-h-dvh-screen flex-col justify-between overflow-hidden bg-[#070B14] px-5 pt-24 pb-10 sm:px-8 md:px-12 lg:px-16"
      >
        {/* Subtle cinematic background layers */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 35%, rgba(200, 164, 93, 0.11) 0%, rgba(14, 21, 38, 0.5) 45%, rgba(7, 11, 20, 1) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Top Presence Line */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between border-b border-white/10 pb-4 text-[11px] sm:text-xs tracking-widest text-slate-400">
          <span className="font-mono text-[#DFC286]">01 / 23</span>
          <span>{content.s01.presenceNote}</span>
        </div>

        {/* Center Brand Reveal */}
        <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1040px] flex-col items-center py-10 sm:py-14 text-center">
          <div className="mb-8 sm:mb-10">
            <BrandLogoSlot
              variant="hero"
              noticeText={content.meta.logoSlotNotice}
            />
          </div>

          <p className="mb-3 text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#DFC286] uppercase">
            {content.s01.subtitle}
          </p>

          <h1
            className={`font-display font-extrabold tracking-tight text-white ${
              isAr
                ? 'text-3xl sm:text-5xl md:text-6xl leading-[1.25]'
                : 'text-3xl sm:text-5xl md:text-6xl leading-[1.1]'
            }`}
          >
            {content.s01.tagline}
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-slate-300">
            {content.s01.description}
          </p>

          <div className="mt-9 sm:mt-11 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStartPresentation}
              className="group inline-flex min-h-[48px] items-center gap-3 rounded-[10px] border border-[#C8A45D] bg-[#C8A45D] px-8 py-3.5 text-sm sm:text-base font-bold text-[#070B14] transition-all hover:bg-[#DFC286] active:scale-[0.98]"
            >
              <span>{content.meta.startPresentation}</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-center gap-2 text-xs text-slate-400">
          <span>{content.meta.scrollToExplore}</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#C8A45D] animate-bounce" />
        </div>
      </section>

      {/* ============================================================
          SECTION 02 — WHO WE ARE (Warm Ivory Editorial Split)
      ============================================================ */}
      <section
        id="section-02"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
              {/* Narrative Column */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#9A7A3A]">02</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                    {content.s02.eyebrow}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D1321]">
                  {content.s02.title}
                </h2>

                <div className="mt-7 space-y-5 text-base sm:text-lg leading-relaxed text-[#334155]">
                  {content.s02.paragraphs.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'font-medium text-[#0D1321]' : ''}>
                      {p}
                    </p>
                  ))}
                </div>

                {/* Experience & Presence Strip */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#0D1321]/10 pt-8">
                  <div className="border-s-2 border-[#C8A45D] ps-4">
                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#0D1321]">
                      {content.s02.experienceBadgeValue}
                    </div>
                    <p className="mt-1 text-sm text-[#526077]">
                      {content.s02.experienceBadgeLabel}
                    </p>
                  </div>
                  <div className="border-s-2 border-[#0D1321]/20 ps-4 flex flex-col justify-center">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[#0D1321]">
                      {content.s02.presenceLocations}
                    </div>
                    <p className="mt-1 text-sm text-[#526077]">
                      ProMedia
                    </p>
                  </div>
                </div>
              </div>

              {/* Editorial Photography Pair (Paris presence) */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-[20px] border border-[#0D1321]/10 bg-[#0D1321] aspect-[3/4]">
                  <img
                    src="/assets/media/elhagan-paris.jpg"
                    alt={isAr ? 'محمد الهجان في باريس' : 'Mohamed El Hagan in Paris'}
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="overflow-hidden rounded-[20px] border border-[#0D1321]/10 bg-[#0D1321] aspect-[3/4] sm:mt-10">
                  <img
                    src="/assets/media/elzozaat-paris.jpg"
                    alt={isAr ? 'الزوزات في باريس' : 'El Zozaat in Paris'}
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* 8 Services Architectural Grid */}
          <Reveal delayMs={100}>
            <div className="mt-16 sm:mt-20 border-t border-[#0D1321]/15 pt-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D1321] mb-6">
                {content.s02.servicesTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-[#0D1321]/10 border border-[#0D1321]/10">
                {content.s02.services.map((service, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-5 sm:p-6 transition-colors hover:bg-[#FAF8F3]"
                  >
                    <span className="font-mono text-xs font-bold text-[#9A7A3A]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-3 font-display text-base font-bold text-[#0D1321]">
                      {service}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 03 — WHY INFLUENCER MARKETING? (Deep Navy Statement)
      ============================================================ */}
      <section
        id="section-03"
        className="bg-[#070B14] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#DFC286]">03</span>
                <span className="h-[1px] w-8 bg-[#C8A45D]" />
                <span className="text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                  {content.s03.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {content.s03.title}
              </h2>
              <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-slate-300">
                {content.s03.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#DFC286] uppercase mb-6">
                {content.s03.outcomesTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {content.s03.outcomes.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-[#0E1526] p-6 sm:p-7 transition-colors hover:border-[#C8A45D]/50"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold text-[#DFC286]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Sparkles className="h-4 w-4 text-[#C8A45D]/70" />
                    </div>
                    <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-100">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Editorial Pull Quote */}
            <blockquote className="mt-14 sm:mt-16 rounded-2xl border border-white/10 border-s-2 border-s-[#C8A45D] bg-white/[0.025] px-6 py-7 sm:px-10 sm:py-9">
              <p
                className={`text-xl sm:text-2xl lg:text-3xl font-semibold text-[#F7F5F0] ${
                  isAr ? 'font-display leading-relaxed' : 'font-serif-editorial italic'
                }`}
              >
                “{content.s03.closingQuote}”
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 04 — THE CHALLENGE (Warm Ivory Split Ledger)
      ============================================================ */}
      <section
        id="section-04"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Sticky Left/Start Editorial Header */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#9A7A3A]">04</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                    {content.s04.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D1321]">
                  {content.s04.title}
                </h2>
                <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#475569]">
                  {content.s04.intro.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="mt-8 border-t-2 border-[#0D1321] pt-5">
                  <p className="font-display text-lg sm:text-xl font-bold text-[#0D1321]">
                    {content.s04.closingQuote}
                  </p>
                </div>
              </div>

              {/* Right/End 7-Row Numbered Ledger */}
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#9A7A3A] uppercase mb-5">
                  {content.s04.challengesTitle}
                </p>
                <div className="divide-y divide-[#0D1321]/10 overflow-hidden rounded-2xl border border-[#0D1321]/12 bg-white">
                  {content.s04.challenges.map((challenge, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-5 p-5 sm:p-6 transition-colors hover:bg-[#FAF8F3]"
                    >
                      <span className="font-mono text-sm font-bold text-[#9A7A3A] pt-0.5 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-base sm:text-lg font-medium text-[#0D1321] leading-relaxed">
                        {challenge}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 05 — THE PROMEDIA SOLUTION (Deep Navy Blueprint)
      ============================================================ */}
      <section
        id="section-05"
        className="bg-[#0B1120] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-white/10">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#DFC286]">05</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                    {content.s05.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                  {content.s05.title}
                </h2>
              </div>
              <div className="lg:col-span-6 space-y-3 text-base sm:text-lg leading-relaxed text-slate-300">
                {content.s05.intro.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#DFC286] uppercase mb-6">
                {content.s05.offeringsTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {content.s05.offerings.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#10182C] p-6 transition-colors hover:border-[#C8A45D]/60"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs font-bold text-[#DFC286]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-[#C8A45D]" />
                    </div>
                    <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-100">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 rounded-2xl border border-[#C8A45D]/35 bg-[#C8A45D]/10 px-6 py-6 sm:px-10 sm:py-8 text-center">
              <p className="font-display text-lg sm:text-2xl font-bold text-[#F7F5F0]">
                {content.s05.closingQuote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 06 — WHY PROMEDIA? (Warm Ivory Asymmetric Bento)
      ============================================================ */}
      <section
        id="section-06"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <div className="max-w-2xl mb-12 sm:mb-14">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#9A7A3A]">06</span>
                <span className="h-[1px] w-8 bg-[#C8A45D]" />
                <span className="text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                  {content.s06.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D1321]">
                {content.s06.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {content.s06.pillars.map((pillar, idx) => {
                const icons = [
                  ShieldCheck,
                  Layers,
                  Users,
                  Target,
                  Sparkles,
                  Compass,
                  CheckCircle2,
                ];
                const Icon = icons[idx % icons.length];
                const isHeroCard = idx === 0;

                return (
                  <div
                    key={idx}
                    className={`flex flex-col justify-between p-7 sm:p-8 border transition-colors ${
                      isHeroCard
                        ? 'md:col-span-2 lg:col-span-2 rounded-[20px] bg-[#070B14] text-white border-[#070B14]'
                        : 'rounded-2xl bg-white text-[#0D1321] border-[#0D1321]/10 hover:border-[#C8A45D]/70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isHeroCard ? 'text-[#DFC286]' : 'text-[#9A7A3A]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Icon
                        className={`h-5 w-5 ${
                          isHeroCard ? 'text-[#DFC286]' : 'text-[#9A7A3A]'
                        }`}
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-display font-extrabold ${
                          isHeroCard
                            ? 'text-2xl sm:text-3xl text-white'
                            : 'text-xl text-[#0D1321]'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm sm:text-base leading-relaxed ${
                          isHeroCard ? 'text-slate-300 max-w-xl' : 'text-[#526077]'
                        }`}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
