import { useState, useCallback, useRef } from 'react';
import { moonPhases } from '../data/moonPhases';
import type { MoonPhase, CalendarDay } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import MoonCard from './MoonCard';
import MoonModal from './MoonModal';
import MoonCalendar from './MoonCalendar';

function addDays(date: Date, n: number): Date {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + n);
  return d;
}

export default function MoonGrid() {
  const { t, lang, toggleLang } = useLanguage();
  const [selectedPhaseId, setSelectedPhaseId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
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
    setSelectedPhaseId(idx !== -1 ? moonPhases[idx].id : null);
    setSelectedDate(null);
  }, []);

  const handleDayClick = useCallback((day: CalendarDay) => {
    setSelectedDate(day.date);
    setSelectedPhaseId(null);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedPhaseId(null);
    setSelectedDate(null);
  }, []);

  const selectedIndex = selectedPhaseId !== null
    ? moonPhases.findIndex((p) => p.id === selectedPhaseId)
    : -1;

  const goToPrevPhase = useCallback(() => {
    if (selectedIndex > 0) setSelectedPhaseId(moonPhases[selectedIndex - 1].id);
  }, [selectedIndex]);

  const goToNextPhase = useCallback(() => {
    if (selectedIndex < moonPhases.length - 1) setSelectedPhaseId(moonPhases[selectedIndex + 1].id);
  }, [selectedIndex]);

  const goToPrevDay = useCallback(() => {
    if (!selectedDate) return;
    setSelectedDate(addDays(selectedDate, -1));
  }, [selectedDate]);

  const goToNextDay = useCallback(() => {
    if (!selectedDate) return;
    setSelectedDate(addDays(selectedDate, 1));
  }, [selectedDate]);

  const isPhaseModal = selectedPhaseId !== null;

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 py-8 md:py-12">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] animate-pulse-soft" style={{ animationDelay: '0s' }} />
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px] animate-pulse-soft" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-purple-500/4 rounded-full blur-[80px] animate-pulse-soft" style={{ animationDelay: '4s' }} />
      </div>

      <div className="text-center mb-6 sm:mb-8 md:mb-12">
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

      {isPhaseModal && selectedIndex >= 0 && (
        <MoonModal
          phase={moonPhases[selectedIndex]}
          onClose={closeModal}
          onPrev={goToPrevPhase}
          onNext={goToNextPhase}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < moonPhases.length - 1}
        />
      )}

      {selectedDate && (
        <MoonModal
          date={selectedDate}
          onClose={closeModal}
          onPrev={goToPrevDay}
          onNext={goToNextDay}
          hasPrev={true}
          hasNext={true}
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
