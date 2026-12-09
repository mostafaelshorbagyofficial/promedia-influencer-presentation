import {
  ArrowUp,
  Building2,
  Mail,
  Phone,
  SlidersHorizontal,
} from 'lucide-react';
import { BrandLogoSlot } from '../components/BrandLogoSlot';
import { Reveal } from '../components/Reveal';
import type { Language, PresentationContent } from '../data/content';

interface Props {
  lang: Language;
  content: PresentationContent;
  onBackToTop: () => void;
}

function PlatformIcon({ name }: { name: string }) {
  switch (name) {
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'TikTok':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3c-3.5 0-6 2.6-6 6.2 0 1.4.2 2.4-.5 3.3-.4.5-1 .8-1.5 1 .4.7 1.3 1.1 2.2 1.3-.3 1-.9 1.7-2.2 2.2 1.4.6 3 .6 4.2 1.4.9.6 2.1 1.6 3.8 1.6s2.9-1 3.8-1.6c1.2-.8 2.8-.8 4.2-1.4-1.3-.5-1.9-1.2-2.2-2.2.9-.2 1.8-.6 2.2-1.3-.5-.2-1.1-.5-1.5-1-.7-.9-.5-1.9-.5-3.3C18 5.6 15.5 3 12 3z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function CapabilitiesAndClosingSections({
  lang,
  content,
  onBackToTop,
}: Props) {
  const isAr = lang === 'ar';

  return (
    <>
      {/* ============================================================
          SECTION 17 — OUR PLATFORMS (Warm Ivory Platform Architecture)
      ============================================================ */}
      <section
        id="section-17"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#9A7A3A]">17</span>
                <span className="h-[1px] w-8 bg-[#C8A45D]" />
                <span className="text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                  {content.s17.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D1321]">
                {content.s17.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#475569]">
                {content.s17.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {content.s17.platforms.map((platform, idx) => (
                <div
                  key={platform.name}
                  className="flex flex-col justify-between rounded-2xl border border-[#0D1321]/10 bg-white p-6 sm:p-7 transition-all hover:border-[#C8A45D]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#070B14] text-[#DFC286]">
                        <PlatformIcon name={platform.name} />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#9A7A3A]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[#0D1321]">
                      {platform.name}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#526077]">
                      {platform.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 18 — CAMPAIGN FORMATS (Deep Navy Architectural Grid)
      ============================================================ */}
      <section
        id="section-18"
        className="bg-[#070B14] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#DFC286]">18</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                    {content.s18.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  {content.s18.title}
                </h2>
              </div>
              <p className="max-w-lg text-base sm:text-lg text-slate-300">
                {content.s18.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {content.s18.formats.map((format, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0E1526] p-6 sm:p-7 transition-colors hover:border-[#C8A45D]/60"
                >
                  <span className="font-mono text-xs font-bold text-[#DFC286] mb-6 block">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {format.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {format.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 19 — INDUSTRIES WE SERVE (Warm Ivory Swiss Grid)
      ============================================================ */}
      <section
        id="section-19"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#9A7A3A]">19</span>
                <span className="h-[1px] w-8 bg-[#C8A45D]" />
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                  <Building2 className="h-3.5 w-3.5" />
                  {content.s19.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D1321]">
                {content.s19.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-[#0D1321]/10 border border-[#0D1321]/10">
              {content.s19.industries.map((industry, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 bg-white p-5 sm:p-6 transition-colors hover:bg-[#FAF8F3]"
                >
                  <span className="font-mono text-xs font-bold text-[#9A7A3A] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-base font-bold text-[#0D1321]">
                    {industry}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#0D1321]/10 border-s-2 border-s-[#C8A45D] bg-white px-6 py-5 sm:px-8">
              <p className="text-base sm:text-lg font-medium text-[#1E293B]">
                {content.s19.closingNote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 20 — CUSTOMIZED CAMPAIGNS (Deep Navy 3x3 Matrix)
      ============================================================ */}
      <section
        id="section-20"
        className="bg-[#0B1120] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#DFC286]">20</span>
                <span className="h-[1px] w-8 bg-[#C8A45D]" />
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  {content.s20.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                {content.s20.title}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                {content.s20.intro}
              </p>
            </div>

            <p className="text-xs font-bold tracking-[0.2em] text-[#DFC286] uppercase mb-6">
              {content.s20.factorsLabel}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.s20.factors.map((factor, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#10182C] px-6 py-5"
                >
                  <span className="font-mono text-sm font-bold text-[#DFC286] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base font-medium text-white">{factor}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 border-y border-[#C8A45D]/40 py-7 text-center">
              <p
                className={`text-xl sm:text-2xl lg:text-3xl font-bold text-[#DFC286] ${
                  isAr ? 'font-display' : 'font-serif-editorial italic'
                }`}
              >
                {content.s20.closingQuote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 21 — OUR BRANDS & COLLABORATIONS (Warm Ivory Verified Showcase)
      ============================================================ */}
      <section
        id="section-21"
        className="bg-[#F7F5F0] text-[#0D1321] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#9A7A3A]">21</span>
                  <span className="h-[1px] w-8 bg-[#C8A45D]" />
                  <span className="text-xs font-semibold tracking-widest text-[#9A7A3A] uppercase">
                    {content.s21.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D1321]">
                  {content.s21.title}
                </h2>
              </div>
              <div className="lg:col-span-6 space-y-3 text-base sm:text-lg text-[#475569] leading-relaxed">
                {content.s21.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Verified Production Showcase (Authentic Local Assets) */}
            <div className="rounded-[20px] border border-[#0D1321]/10 bg-white p-6 sm:p-8 lg:p-10 mb-10">
              <div className="mb-8 max-w-2xl">
                <span className="inline-block rounded-lg border border-[#C8A45D]/50 bg-[#C8A45D]/10 px-3 py-1 text-xs font-bold text-[#9A7A3A] mb-3">
                  {content.meta.featuredProductionBadge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0D1321]">
                  {content.meta.featuredProductionTitle}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#526077]">
                  {content.meta.featuredProductionDesc}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {[
                  {
                    src: '/assets/creators/mohamed-el-hagan.jpg',
                    caption: isAr ? 'محمد الهجان — ProMedia' : 'Mohamed El Hagan — ProMedia',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/creators/karim-el-shazly.jpg',
                    caption: isAr ? 'كريم الشاذلي — الإدارة والأسرة' : 'Karim El Shazly — Management & Family',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/creators/ali-ghozlan.jpg',
                    caption: isAr ? 'علي غزلان — الأعمال والقطاع الصحي' : 'Ali Ghozlan — Business & Healthcare',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/creators/nesma-khedr.jpg',
                    caption: isAr ? 'نسمة خضر — الأسرة وأسلوب الحياة' : 'Nesma Khedr — Family & Lifestyle',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/media/group-train-station.jpg',
                    caption: isAr ? 'كواليس التصوير الميداني — ProMedia' : 'On-Location Field Production — ProMedia',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/creators/amr-sherif.jpg',
                    caption: isAr ? 'عمرو شريف — الطعام والمطاعم' : 'Amr Sherif — Food & Restaurants',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/creators/karim-el-sayed.jpg',
                    caption: isAr ? 'كريم السيد — السفر والسياحة' : 'Kareem El Sayed — Travel & Tourism',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/creators/heikal-twins.jpg',
                    caption: isAr ? 'هيكل توينز — الترفيه والكوميديا' : 'Heikal Twins — Entertainment & Comedy',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/media/elzozaat-airport.jpg',
                    caption: isAr ? 'الزوزات — انطلاق جولات التصوير' : 'El Zozaat — International Shoot Departure',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/creators/sara-abdel-salam.jpg',
                    caption: isAr ? 'سارة عبد السلام — الطعام والمطبخ' : 'Sara Abdel Salam — Food & Culinary',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/creators/ahmed-badawy.jpg',
                    caption: isAr ? 'أحمد بدوي — السفر والاستكشاف' : 'Ahmed Badawy — Travel & Exploration',
                    letterboxed: false,
                  },
                  {
                    src: '/assets/media/group-snow-duo.jpg',
                    caption: isAr ? 'كواليس الرحلات الشتوية — ProMedia' : 'Winter Travel Production — ProMedia',
                    letterboxed: false,
                  },
                ].map((media) => (
                  <figure
                    key={media.src}
                    className="overflow-hidden rounded-2xl border border-[#0D1321]/10 bg-[#0D1321]"
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={media.src}
                        alt={media.caption}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full transition-transform duration-500 hover:scale-[1.03] ${
                          media.letterboxed ? 'crop-letterbox' : 'object-cover object-top'
                        }`}
                      />
                    </div>
                    <figcaption className="bg-[#0D1321] px-3.5 py-2.5 text-[11px] sm:text-xs text-slate-300 leading-snug">
                      {media.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Replaceable Verified Partner Logos Slot (Zero fabricated logos) */}
            <div className="rounded-2xl border border-dashed border-[#0D1321]/25 bg-white/70 p-8 sm:p-10 text-center">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0D1321]">
                {content.meta.partnerSlotTitle}
              </h3>
              <p className="mt-2 mx-auto max-w-2xl text-sm text-[#526077]">
                {content.meta.partnerSlotDesc}
              </p>
              <p className="mt-6 font-display text-xl sm:text-2xl font-extrabold text-[#9A7A3A]">
                {content.s21.closingQuote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 22 — HOW WE WORK (Deep Navy 7-Step Process Timeline)
      ============================================================ */}
      <section
        id="section-22"
        className="bg-[#070B14] text-white py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1160px]">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#DFC286]">22</span>
                <span className="h-[1px] w-8 bg-[#C8A45D]" />
                <span className="text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                  {content.s22.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                {content.s22.title}
              </h2>
            </div>

            <div className="relative space-y-5">
              {/* Vertical architectural spine */}
              <div className="pointer-events-none absolute top-4 bottom-4 start-6 sm:start-8 w-[1px] bg-gradient-to-b from-[#C8A45D] via-[#C8A45D]/40 to-transparent" />

              {content.s22.steps.map((step) => (
                <div
                  key={step.number}
                  className="relative flex items-start gap-6 sm:gap-8"
                >
                  <div className="relative z-10 flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-[#C8A45D] bg-[#070B14] font-mono text-sm sm:text-base font-bold text-[#DFC286] tabular-nums">
                    {step.number}
                  </div>
                  <div className="flex-1 rounded-2xl border border-white/10 bg-[#0E1526] p-5 sm:p-7 transition-colors hover:border-[#C8A45D]/50">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 23 — LET'S WORK TOGETHER (Cinematic Closing Screen)
      ============================================================ */}
      <footer
        id="section-23"
        className="relative overflow-hidden bg-[#070B14] text-white pt-24 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-[#C8A45D]/30 safe-pb"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(200, 164, 93, 0.12) 0%, rgba(7, 11, 20, 1) 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1040px] text-center">
          <Reveal>
            <div className="mb-10 flex justify-center">
              <BrandLogoSlot
                variant="footer"
                noticeText={content.meta.logoSlotNotice}
              />
            </div>

            <div className="inline-flex items-center gap-3 mb-4">
              <span className="font-mono text-xs font-bold text-[#DFC286]">23</span>
              <span className="h-[1px] w-8 bg-[#C8A45D]" />
              <span className="text-xs font-semibold tracking-widest text-[#DFC286] uppercase">
                {content.s23.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              {content.s23.title}
            </h2>

            <div className="mt-7 mx-auto max-w-2xl space-y-4 text-base sm:text-lg leading-relaxed text-slate-300">
              {content.s23.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <p
              className={`mt-9 text-2xl sm:text-3xl font-bold text-[#DFC286] ${
                isAr ? 'font-display' : 'font-serif-editorial italic'
              }`}
            >
              {content.s23.closingQuote}
            </p>

            {/* Contact Cards */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <a
                href="mailto:contact@pro-media.net"
                className="group flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] px-6 py-6 transition-all hover:border-[#C8A45D] hover:bg-[#C8A45D]/10"
              >
                <Mail className="h-5 w-5 text-[#DFC286] mb-3" />
                <span className="text-xs tracking-widest text-slate-400 uppercase">
                  {content.s23.emailLabel}
                </span>
                <span dir="ltr" className="mt-1.5 font-mono text-base sm:text-lg font-semibold text-white">
                  contact@pro-media.net
                </span>
              </a>

              <a
                href="tel:+201061119700"
                className="group flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] px-6 py-6 transition-all hover:border-[#C8A45D] hover:bg-[#C8A45D]/10"
              >
                <Phone className="h-5 w-5 text-[#DFC286] mb-3" />
                <span className="text-xs tracking-widest text-slate-400 uppercase">
                  {content.s23.phoneLabel}
                </span>
                <span dir="ltr" className="mt-1.5 font-mono text-base sm:text-lg font-semibold text-white">
                  +201061119700
                </span>
              </a>
            </div>

            {/* Brand Disciplines & Footer Bar */}
            <div className="mt-14 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
              <span>{content.s23.brandDisciplines}</span>
              <button
                type="button"
                onClick={onBackToTop}
                className="inline-flex items-center gap-2 rounded-[10px] border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#C8A45D] hover:text-[#DFC286]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>{content.meta.backToTop}</span>
              </button>
              <span>{content.s23.copyright}</span>
            </div>
          </Reveal>
        </div>
      </footer>
    </>
  );
}
