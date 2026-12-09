import { useCallback, useEffect, useMemo, useState } from 'react';
import { TopNav } from './components/TopNav';
import { CONTENT, type Language } from './data/content';
import { usePresentationTimer } from './hooks/usePresentationTimer';
import { useScrollTracking } from './hooks/useScrollTracking';
import { CapabilitiesAndClosingSections } from './sections/CapabilitiesAndClosingSections';
import { OpeningAndStrategySections } from './sections/OpeningAndStrategySections';
import { SpecializedVerticalsSections } from './sections/SpecializedVerticalsSections';
import { TalentAndEntertainmentSections } from './sections/TalentAndEntertainmentSections';

export function App() {
  // Default language: Arabic (RTL)
  const [lang, setLang] = useState<Language>('ar');
  const content = CONTENT[lang];
  const elapsedTime = usePresentationTimer();

  const sectionIds = useMemo(
    () => content.sectionsMeta.map((s) => s.id),
    [content.sectionsMeta]
  );

  const { progress, activeIndex } = useScrollTracking(sectionIds);

  // Sync HTML lang, dir, and document title immediately
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = content.meta.siteTitle;
  }, [lang, content.meta.siteTitle]);

  // Preserve current scroll position when switching languages
  const handleToggleLanguage = useCallback(() => {
    const currentScrollY = window.scrollY;
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: currentScrollY, behavior: 'auto' });
    });
  }, []);

  const handleJumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Subtle keyboard navigation shortcuts (PageDown / PageUp / Alt+Arrow) without interrupting normal scroll
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.altKey && e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = Math.min(sectionIds.length - 1, activeIndex + 1);
        handleJumpToSection(sectionIds[nextIdx]);
      } else if (e.altKey && e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIdx = Math.max(0, activeIndex - 1);
        handleJumpToSection(sectionIds[prevIdx]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleJumpToSection, sectionIds]);

  return (
    <div className="min-h-dvh-screen bg-[#070B14] text-[#F7F5F0]">
      <TopNav
        lang={lang}
        content={content}
        elapsedTime={elapsedTime}
        progress={progress}
        activeIndex={activeIndex}
        onToggleLanguage={handleToggleLanguage}
        onJumpToSection={handleJumpToSection}
      />

      <main>
        <OpeningAndStrategySections
          lang={lang}
          content={content}
          onStartPresentation={() => handleJumpToSection('section-02')}
        />
        <TalentAndEntertainmentSections lang={lang} content={content} />
        <SpecializedVerticalsSections lang={lang} content={content} />
        <CapabilitiesAndClosingSections
          lang={lang}
          content={content}
          onBackToTop={() => handleJumpToSection('section-01')}
        />
      </main>
    </div>
  );
}

export default App;
