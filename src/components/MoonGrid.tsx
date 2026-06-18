import { useState, useCallback, useRef } from 'react';
import { moonPhases } from '../data/moonPhases';
import type { MoonPhase, CalendarDay } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import MoonCard from './MoonCard';
import MoonModal from './MoonModal';
import MoonCalendar from './MoonCalendar';

export default function MoonGrid() {
  const { t, lang, toggleLang } = useLanguage();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    const ratio = maxScroll > 0 ? scrollLeft / maxScroll : 0;
    setActiveIndex(Math.round(ratio * (moonPhases.length - 1)));
  }, []);

  const openModal = useCallback((phase: MoonPhase) => {
    const idx = moonPhases.findIndex((p) => p.id === phase.id);
    setSelectedId(idx !== -1 ? moonPhases[idx].id : null);
  }, []);

  const handleDayClick = useCallback((day: CalendarDay) => {
    const idx = Math.round((day.phaseValue % 1) * 8) % 8;
    setSelectedId(moonPhases[idx]?.id ?? null);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedId(null);
  }, []);

  const selectedIndex = selectedId !== null
    ? moonPhases.findIndex((p) => p.id === selectedId)
    : -1;

  const goToPrev = useCallback(() => {
    if (selectedIndex > 0) setSelectedId(moonPhases[selectedIndex - 1].id);
  }, [selectedIndex]);

  const goToNext = useCallback(() => {
    if (selectedIndex < moonPhases.length - 1) setSelectedId(moonPhases[selectedIndex + 1].id);
  }, [selectedIndex]);

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 py-8 md:py-12">
      <div className="text-center mb-8 md:mb-12">
        <h1 className="font-space text-2xl sm:text-3xl md:text-5xl font-bold text-white tracking-[0.15em] mb-2 md:mb-3">
          {t('MOON PHASES')}
        </h1>
        <p className="font-space text-[10px] sm:text-xs md:text-sm text-blue-300/40 tracking-[0.3em] uppercase">
          {t('The Lunar Cycle Collection')}
        </p>
      </div>

      <button
        onClick={toggleLang}
        className="fixed top-4 right-4 z-50 font-space text-xs tracking-wider px-3 py-1.5 rounded-full border border-white/10 bg-space-dark/80 backdrop-blur-sm text-blue-300/70 hover:text-blue-300 hover:border-blue-400/30 transition-all duration-200"
      >
        {lang === 'en' ? 'ES' : 'EN'}
      </button>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex sm:hidden overflow-x-auto snap-x snap-mandatory gap-4 pb-4 scrollbar-hide"
      >
        {moonPhases.map((phase, i) => (
          <div
            key={phase.id}
            className="snap-start shrink-0 w-[85vw] max-w-[380px] first:ml-4 last:mr-4"
            style={{
              animation: `fadeIn 0.5s ease-out forwards`,
              animationDelay: `${i * 0.1}s`,
              opacity: 0,
            }}
          >
            <MoonCard phase={phase} onClick={openModal} />
          </div>
        ))}
      </div>

      <div className="flex sm:hidden justify-center gap-2 mt-2 mb-6">
        {moonPhases.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              const child = scrollRef.current?.children[i] as HTMLElement | undefined;
              child?.scrollIntoView({ behavior: 'smooth', inline: 'start' });
            }}
            className={`rounded-full transition-all duration-300 ${
              i === activeIndex
                ? 'bg-blue-400 w-5 h-2'
                : 'bg-white/20 hover:bg-white/40 w-2 h-2'
            }`}
          />
        ))}
      </div>

      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 justify-items-center">
        {moonPhases.map((phase, i) => (
          <div
            key={phase.id}
            style={{
              animation: `fadeIn 0.5s ease-out forwards`,
              animationDelay: `${i * 0.1}s`,
              opacity: 0,
            }}
          >
            <MoonCard phase={phase} onClick={openModal} />
          </div>
        ))}
      </div>

      <div className="mt-4 sm:mt-8 md:mt-12">
        <MoonCalendar onDayClick={handleDayClick} />
      </div>

      {selectedIndex >= 0 && (
        <MoonModal
          phase={moonPhases[selectedIndex]}
          onClose={closeModal}
          onPrev={goToPrev}
          onNext={goToNext}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < moonPhases.length - 1}
        />
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
