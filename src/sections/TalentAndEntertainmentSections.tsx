import { Check, Plane, Smile, Utensils, Users } from 'lucide-react';
import { CreatorCard } from '../components/CreatorCard';
import { Reveal } from '../components/Reveal';
import {
  CREATORS,
  FEATURED_GALLERY_ONE,
  FEATURED_GALLERY_TWO,
  prioritizeCreatorRoster,
} from '../data/creators';
import type { Language, PresentationContent } from '../data/content';

interface Props {
  lang: Language;
  content: PresentationContent;
}

const ENTERTAINMENT_IDS = prioritizeCreatorRoster([
  'el-zozaat',
  'shad-el-habl',
  'mahmoud-el-sisy',
  'ahmed-karim',
  'heikal-twins',
  'bebeto',
  'kahraba',
  'tamer-el-gayar',
  'amr-olo',
  'kabro-fawzy',
]);

const TRAVEL_IDS = prioritizeCreatorRoster([
  'mohamed-el-hagan',
  'el-zozaat',
  'karim-el-sayed',
  'ahmed-badawy',
  'mohamed-el-hady',
  'moneim-el-qersh',
  'asmaa-raouf',
  'amr-el-agizy',
  'marina',
  'nesma-khedr',
]);

const FAMILY_IDS = prioritizeCreatorRoster(
  [
    'nesma-khedr',
    'el-zozaat',
    'mahmoud-helail',
    'ahlam-mohamed-osama',
    'ahmed-ibrahim-wife',
    'nadia-el-sayed',
    'karim-el-shazly',
  ],
  'nesma-khedr'
);

const FOOD_IDS = prioritizeCreatorRoster(
  [
    'mohamed-salah',
    'amr-sherif',
    'moneesh',
    'tamer-el-gayar',
    'sara-abdel-salam',
    'nadia-el-sayed',
    'mahmoud-zizo',
  ],
  'mohamed-salah'
);

export function TalentAndEntertainmentSections({ lang, content }: Props) {
  const isAr = lang === 'ar';

  return (
    <>
      {/* ============================================================
          SECTION 07 — FEATURED INFLUENCERS (Two 8-Profile Galleries)
      ============================================================ */}
      <section
        id="section-07"
        className="bg-[#070B14] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#DFC286]">07</span>
                <span className="h-[1px] w-8 bg-[#C8A45D]" />
                <span className="text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                  {content.s07.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {content.s07.title}
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
                {content.s07.description}
              </p>
            </div>
          </Reveal>

          {/* Gallery I — 8 Creators */}
          <Reveal>
            <div className="mb-16">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-7">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#DFC286]">
                  {content.s07.galleryOneTitle}
                </h3>
                <span className="font-mono text-xs text-slate-400">01 — 08</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {FEATURED_GALLERY_ONE.map((id) => (
                  <CreatorCard
                    key={id}
                    creator={CREATORS[id]}
                    lang={lang}
                    verifiedLabel={content.meta.verifiedProfileLabel}
                    theme="dark"
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Gallery II — 8 Creators */}
          <Reveal>
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-7">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#DFC286]">
                  {content.s07.galleryTwoTitle}
                </h3>
                <span className="font-mono text-xs text-slate-400">09 — 16</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {FEATURED_GALLERY_TWO.map((id) => (
                  <CreatorCard
                    key={id}
                    creator={CREATORS[id]}
                    lang={lang}
                    verifiedLabel={content.meta.verifiedProfileLabel}
                    theme="dark"
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 08 — ENTERTAINMENT & COMEDY (Warm Ivory Asymmetric)
      ============================================================ */}
      <section
        id="section-08"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#9A7A3A]">08</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                    <Smile className="h-3.5 w-3.5" />
                    {content.s08.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D1321]">
                  {content.s08.title}
                </h2>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
                  {content.s08.description}
                </p>

                {/* Campaign Opportunities */}
                <div className="mt-8 border-t border-[#0D1321]/12 pt-6">
                  <p className="text-xs font-bold tracking-widest text-[#9A7A3A] uppercase mb-4">
                    {content.meta.campaignOpportunitiesLabel}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {content.s08.opportunities.map((opp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#1E293B]"
                      >
                        <Check className="h-4 w-4 text-[#9A7A3A] shrink-0 mt-1" />
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verified Photography Diptych */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-[20px] border border-[#0D1321]/10 bg-[#0D1321]">
                  <img
                    src="/assets/media/group-mountain.jpg"
                    alt={isAr ? 'الزوزات ومحمد الهجان' : 'El Zozaat and Mohamed El Hagan'}
                    loading="lazy"
                    className="h-full w-full crop-letterbox"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden rounded-[20px] border border-[#0D1321]/10 bg-[#0D1321] sm:mt-8">
                  <img
                    src="/assets/media/group-train-station.jpg"
                    alt={isAr ? 'الزوزات ومحمد الهجان' : 'El Zozaat and Mohamed El Hagan'}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-[#0D1321]/12 pt-10">
              <p className="text-xs font-bold tracking-widest text-[#9A7A3A] uppercase mb-6">
                {content.meta.creatorsRosterLabel} ({ENTERTAINMENT_IDS.length})
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {ENTERTAINMENT_IDS.map((id) => (
                  <CreatorCard
                    key={id}
                    creator={CREATORS[id]}
                    lang={lang}
                    verifiedLabel={content.meta.verifiedProfileLabel}
                    theme="light"
                    compact
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 09 — TRAVEL & TOURISM (Deep Navy Cinematic Mosaic)
      ============================================================ */}
      <section
        id="section-09"
        className="bg-[#070B14] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#DFC286]">09</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                    <Plane className="h-3.5 w-3.5" />
                    {content.s09.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  {content.s09.title}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                  {content.s09.description}
                </p>
              </div>
            </div>

            {/* Authentic Travel Photography Mosaic (Unique non-Paris travel shots) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-12">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A]">
                <img
                  src="/assets/media/group-flight.jpg"
                  alt={isAr ? 'الزوزات ومحمد الهجان على متن الرحلة' : 'El Zozaat and Mohamed El Hagan onboard'}
                  loading="lazy"
                  className="h-full w-full crop-letterbox"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A]">
                <img
                  src="/assets/media/elzozaat-airport.jpg"
                  alt={isAr ? 'انطلاق الرحلات السياحية من المطار' : 'Travel launch at the airport'}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A]">
                <img
                  src="/assets/media/group-cablecar.jpg"
                  alt={isAr ? 'تجارب السفر الجبلية' : 'Mountain cable car travel experience'}
                  loading="lazy"
                  className="h-full w-full crop-letterbox"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A]">
                <img
                  src="/assets/media/elhagan-snowmobile.jpg"
                  alt={isAr ? 'مغامرات السفر الشتوية' : 'Winter snowmobile travel adventure'}
                  loading="lazy"
                  className="h-full w-full crop-letterbox"
                />
              </div>
            </div>

            {/* Travel Opportunities Strip */}
            <div className="rounded-2xl border border-white/10 bg-[#0E1526] p-6 sm:p-8 mb-12">
              <p className="text-xs font-bold tracking-widest text-[#DFC286] uppercase mb-5">
                {content.meta.campaignOpportunitiesLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {content.s09.opportunities.map((opp, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#C8A45D] pt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-base text-slate-200">{opp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 11 Travel Creators */}
            <p className="text-xs font-bold tracking-widest text-[#DFC286] uppercase mb-6">
              {content.meta.creatorsRosterLabel} ({TRAVEL_IDS.length})
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {TRAVEL_IDS.map((id) => (
                <CreatorCard
                  key={id}
                  creator={CREATORS[id]}
                  lang={lang}
                  verifiedLabel={content.meta.verifiedProfileLabel}
                  theme="dark"
                  compact
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 10 — FAMILY & LIFESTYLE (Warm Ivory Magazine Spread)
      ============================================================ */}
      <section
        id="section-10"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Info + Opportunities */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#9A7A3A]">10</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                    <Users className="h-3.5 w-3.5" />
                    {content.s10.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0D1321]">
                  {content.s10.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#475569]">
                  {content.s10.description}
                </p>

                <div className="mt-8 rounded-2xl border border-[#0D1321]/10 bg-white p-6">
                  <p className="text-xs font-bold tracking-widest text-[#9A7A3A] uppercase mb-4">
                    {content.meta.campaignOpportunitiesLabel}
                  </p>
                  <ul className="space-y-3">
                    {content.s10.opportunities.map((opp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#1E293B]"
                      >
                        <Check className="h-4 w-4 text-[#9A7A3A] shrink-0 mt-1" />
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right 7-Creator Roster */}
              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-widest text-[#9A7A3A] uppercase mb-5">
                  {content.meta.creatorsRosterLabel} ({FAMILY_IDS.length})
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
                  {FAMILY_IDS.map((id) => (
                    <CreatorCard
                      key={id}
                      creator={CREATORS[id]}
                      lang={lang}
                      verifiedLabel={content.meta.verifiedProfileLabel}
                      theme="light"
                      compact
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 11 — FOOD & RESTAURANTS (Deep Charcoal Culinary Editorial)
      ============================================================ */}
      <section
        id="section-11"
        className="bg-[#111318] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#DFC286]">11</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                    <Utensils className="h-3.5 w-3.5" />
                    {content.s11.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  {content.s11.title}
                </h2>
              </div>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
                {content.s11.description}
              </p>
            </div>

            {/* 5 Food Creators */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 mb-12">
              {FOOD_IDS.map((id) => (
                <CreatorCard
                  key={id}
                  creator={CREATORS[id]}
                  lang={lang}
                  verifiedLabel={content.meta.verifiedProfileLabel}
                  theme="dark"
                  compact
                />
              ))}
            </div>

            {/* Culinary Campaign Opportunities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.s11.opportunities.map((opp, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
                >
                  <span className="font-mono text-xs font-bold text-[#DFC286]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm sm:text-base text-slate-200">{opp}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
