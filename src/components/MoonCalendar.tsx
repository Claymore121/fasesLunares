import { useMemo, useState } from 'react';
import { generateMonthCalendar, getTodayMoonData } from '../utils/moonCalc';
import type { CalendarDay } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import MoonPhaseImage from './MoonPhaseImage';
import { moonPhases } from '../data/moonPhases';

interface Props {
  onDayClick: (day: CalendarDay) => void;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function MoonCalendar({ onDayClick }: Props) {
  const { t, lang } = useLanguage();
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const days = useMemo(
    () => generateMonthCalendar(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const todayData = useMemo(() => getTodayMoonData(), []);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const todayPhase = moonPhases.find((p) => p.name === todayData.name);

  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      <div className="mb-6 bg-space-darkest/40 backdrop-blur-md rounded-2xl border border-white/[0.06] p-4 md:p-6 shadow-[0_0_30px_rgba(100,140,255,0.05)]">
        <div className="flex items-center gap-4">
          {todayPhase && (
            <MoonPhaseImage
              frameNumber={todayData.frameNumber}
              phase={todayPhase}
              size={80}
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-space text-xs tracking-[0.2em] text-blue-300/40 uppercase">
                {t('Today')}
              </span>
              <span className="font-space text-[10px] text-blue-200/30">
                {today.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <h3 className="font-space text-lg font-bold text-white tracking-wider">
              {t(todayData.name)}
            </h3>
            <div className="flex items-center gap-3 mt-1">
              <span className="font-space text-xs text-blue-200/60">
                {todayData.illumination}{t('% illuminated')}
              </span>
              <span className="text-sm">{todayData.icon}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-space-darkest/40 backdrop-blur-md rounded-2xl border border-white/[0.06] p-4 md:p-6 shadow-[0_0_30px_rgba(100,140,255,0.05)]">
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="font-space text-xs tracking-wider text-blue-300/50 hover:text-blue-300/80 transition-colors">
            {t('← PREV')}
          </button>
          <h2 className="font-space text-lg md:text-xl font-bold text-white tracking-[0.15em]">
            {t(MONTHS[viewMonth])} {viewYear}
          </h2>
          <button onClick={nextMonth} className="font-space text-xs tracking-wider text-blue-300/50 hover:text-blue-300/80 transition-colors">
            {t('NEXT →')}
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {WEEKDAYS.map((wd) => (
            <div key={wd} className="text-center font-space text-[9px] tracking-wider text-blue-300/40 py-1">
              {t(wd)}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map((day, i) => {
            const phase = moonPhases[Math.round((day.phaseValue % 1) * 8) % 8];
            return (
              <button
                key={i}
                onClick={() => onDayClick(day)}
                className={`
                  relative flex flex-col items-center justify-center
                  aspect-square rounded-lg p-1
                  transition-all duration-200
                  ${day.isToday ? 'ring-2 ring-yellow-400/70 bg-yellow-400/10 shadow-[0_0_10px_rgba(250,204,21,0.15)]' : 'hover:bg-white/5'}
                  ${!day.isCurrentMonth ? 'opacity-30' : ''}
                `}
              >
                <MoonPhaseImage
                  frameNumber={day.frameNumber}
                  phase={phase}
                  size={28}
                />
                <span className={`
                  font-space text-[9px] mt-0.5
                  ${day.isToday ? 'text-yellow-300 font-bold' : 'text-blue-200/50'}
                `}>
                  {day.day}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
