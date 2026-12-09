import {
  Briefcase,
  Check,
  Dumbbell,
  GraduationCap,
  HeartHandshake,
  Stethoscope,
} from 'lucide-react';
import { CreatorCard } from '../components/CreatorCard';
import { Reveal } from '../components/Reveal';
import { CREATORS, prioritizeCreatorRoster } from '../data/creators';
import type { Language, PresentationContent } from '../data/content';

interface Props {
  lang: Language;
  content: PresentationContent;
}

const BUSINESS_IDS = prioritizeCreatorRoster([
  'mohamed-el-hagan',
  'ali-ghozlan',
  'karim-el-shazly',
]);
const EDUCATION_IDS = prioritizeCreatorRoster([
  'karim-el-shazly',
  'mohamed-el-hagan',
  'ali-ghozlan',
]);
const MEDICAL_IDS = prioritizeCreatorRoster([
  'ali-ghozlan',
  'ahmed-el-shafei',
]);

export function SpecializedVerticalsSections({ lang, content }: Props) {
  const isAr = lang === 'ar';

  return (
    <>
      {/* ============================================================
          SECTION 12 — BUSINESS & ENTREPRENEURSHIP (Warm Ivory Boardroom)
      ============================================================ */}
      <section
        id="section-12"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#9A7A3A]">12</span>
                <span className="h-[1px] w-8 bg-[#C8A45D]" />
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                  <Briefcase className="h-3.5 w-3.5" />
                  {content.s12.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D1321]">
                {content.s12.title}
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
                {content.s12.description}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* 3 Business Leaders */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {BUSINESS_IDS.map((id) => (
                  <CreatorCard
                    key={id}
                    creator={CREATORS[id]}
                    lang={lang}
                    verifiedLabel={content.meta.verifiedProfileLabel}
                    theme="light"
                  />
                ))}
              </div>

              {/* Dual Matrix: Content Directions + Campaign Opportunities */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-[#0D1321]/10 bg-white p-6 sm:p-7">
                  <p className="text-xs font-bold tracking-widest text-[#9A7A3A] uppercase mb-5">
                    {content.meta.contentDirectionsLabel}
                  </p>
                  <ul className="space-y-3.5">
                    {content.s12.contentDirections.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#1E293B]"
                      >
                        <span className="font-mono text-xs font-bold text-[#9A7A3A] pt-1">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#0D1321]/10 bg-[#070B14] text-white p-6 sm:p-7">
                  <p className="text-xs font-bold tracking-widest text-[#DFC286] uppercase mb-5">
                    {content.meta.campaignOpportunitiesLabel}
                  </p>
                  <ul className="space-y-3.5">
                    {content.s12.opportunities.map((opp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-200"
                      >
                        <Check className="h-4 w-4 text-[#DFC286] shrink-0 mt-1" />
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 13 — MANAGEMENT & EDUCATION (Deep Navy Academic Split)
      ============================================================ */}
      <section
        id="section-13"
        className="bg-[#0B1120] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#DFC286]">13</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {content.s13.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  {content.s13.title}
                </h2>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
                  {content.s13.description}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {content.s13.opportunities.map((opp, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-[#10182C] px-4 py-3.5 text-sm text-slate-200 flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs font-bold text-[#DFC286] pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{opp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {EDUCATION_IDS.map((id) => (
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
          SECTION 14 — SPORTS & FITNESS (Warm Ivory Kinetic Spotlight)
      ============================================================ */}
      <section
        id="section-14"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <CreatorCard
                  creator={CREATORS['el-zozaat']}
                  lang={lang}
                  verifiedLabel={content.meta.verifiedProfileLabel}
                  theme="light"
                />
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#9A7A3A]">14</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                    <Dumbbell className="h-3.5 w-3.5" />
                    {content.s14.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D1321]">
                  {content.s14.title}
                </h2>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
                  {content.s14.description}
                </p>

                <div className="mt-8 border-t border-[#0D1321]/12 pt-7">
                  <p className="text-xs font-bold tracking-widest text-[#9A7A3A] uppercase mb-5">
                    {content.meta.campaignOpportunitiesLabel}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {content.s14.opportunities.map((opp, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-2xl border border-[#0D1321]/10 bg-white p-4"
                      >
                        <span className="font-mono text-xs font-bold text-[#9A7A3A] pt-0.5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-[#0D1321]">
                          {opp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 15 — MEDICAL & HEALTHCARE (Crisp Clinical White)
      ============================================================ */}
      <section
        id="section-15"
        className="bg-white text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-[#0D1321]/10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#0F766E]">15</span>
                  <span className="h-[1px] w-8 bg-[#0F766E]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#0F766E] uppercase">
                    <Stethoscope className="h-3.5 w-3.5" />
                    {content.s15.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D1321]">
                  {content.s15.title}
                </h2>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
                  {content.s15.description}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {content.s15.opportunities.map((opp, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                    >
                      <Check className="h-4 w-4 text-[#0F766E] shrink-0 mt-1" />
                      <span className="text-sm sm:text-base text-[#1E293B]">{opp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {MEDICAL_IDS.map((id) => (
                  <CreatorCard
                    key={id}
                    creator={CREATORS[id]}
                    lang={lang}
                    verifiedLabel={content.meta.verifiedProfileLabel}
                    theme="light"
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 16 — SOCIAL RESPONSIBILITY (Deep Navy Human Impact)
      ============================================================ */}
      <section
        id="section-16"
        className="bg-[#070B14] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#DFC286]">16</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                    <HeartHandshake className="h-3.5 w-3.5" />
                    {content.s16.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  {content.s16.title}
                </h2>

                <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-slate-300">
                  {content.s16.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="mt-9 border-t border-white/10 pt-7">
                  <p className="text-xs font-bold tracking-widest text-[#DFC286] uppercase mb-5">
                    {content.meta.campaignOpportunitiesLabel}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {content.s16.opportunities.map((opp, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0E1526] px-4 py-3.5"
                      >
                        <span className="font-mono text-xs font-bold text-[#DFC286]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm sm:text-base text-slate-200">{opp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <CreatorCard
                  creator={CREATORS['mohamed-el-hagan']}
                  lang={lang}
                  verifiedLabel={content.meta.verifiedProfileLabel}
                  theme="dark"
                />
                <p className="mt-3 text-xs text-slate-400 text-center">
                  {isAr ? 'محمد الهجان — شبكة ProMedia' : 'Mohamed El Hagan — ProMedia Network'}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
