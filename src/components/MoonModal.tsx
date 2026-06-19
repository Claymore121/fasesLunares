import { useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import type { MoonPhase } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import MoonPhaseImage from './MoonPhaseImage';
import { getCardFrameNumber, getMoonData } from '../utils/moonCalc';
import { moonPhases } from '../data/moonPhases';

interface Props {
  phase?: MoonPhase;
  date?: Date;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

const typeColors: Record<string, string> = {
  Dark: 'from-gray-900 to-space-darkest',
  Crescent: 'from-space-light to-space-dark',
  Quarter: 'from-space-accent to-space-medium',
  Gibbous: 'from-blue-800 to-space-light',
  Full: 'from-blue-600 to-space-accent',
};

function isSameDay(a: Date, b: Date): boolean {
  return a.getUTCFullYear() === b.getUTCFullYear()
    && a.getUTCMonth() === b.getUTCMonth()
    && a.getUTCDate() === b.getUTCDate();
}

export default function MoonModal({ phase, date, onClose, onPrev, onNext, hasPrev, hasNext }: Props) {
  const { t, lang } = useLanguage();
  const isDayMode = date != null;

  const frameNumber = useMemo(
    () => isDayMode ? getMoonData(date!).frameNumber : getCardFrameNumber(phase!.id),
    [isDayMode, date, phase]
  );

  const dayData = useMemo(
    () => isDayMode ? getMoonData(date!) : null,
    [isDayMode, date]
  );

  const today = useMemo(() => {
    const now = new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }, []);
  const isToday = isDayMode && isSameDay(date!, today);

  const displayName = isDayMode ? dayData!.name : phase!.name;
  const displayType = isDayMode ? dayData!.type : phase!.type;
  const displayIllumination = isDayMode ? dayData!.illumination : phase!.illumination;
  const displayIcon = isDayMode ? dayData!.icon : phase!.icon;
  const displayDescription = isDayMode ? dayData!.description : phase!.description;
  const displayPhase = isDayMode ? moonPhases.find((p) => p.name === dayData!.name) : phase;
  const colorKey = displayType;
  const itemId = isDayMode ? `#${String(date!.getUTCDate()).padStart(2, '0')}` : `#${String(phase!.id).padStart(2, '0')}`;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    },
    [onClose, onPrev, onNext, hasPrev, hasNext]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  const dateLabel = isDayMode
    ? date!.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { timeZone: 'UTC', month: 'long', day: 'numeric' })
    : '';

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        style={{ animation: 'modalFadeIn 0.3s ease-out forwards' }}
      />

      <div
        className={`
          relative z-10 w-full max-w-md
          ${isToday ? 'rounded-2xl overflow-hidden p-[2px]' : ''}
        `}
        style={isToday ? {
          background: 'conic-gradient(from 0deg, #fbbf24, #f59e0b, #fbbf24, #f59e0b, #fbbf24)',
          animation: 'spinGradient 3s linear infinite, modalScaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        } : { animation: 'modalScaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}
      >
        <div
          className={`
            rounded-2xl p-6 md:p-8
            bg-gradient-to-b ${typeColors[colorKey] || 'from-space-medium/90 to-space-dark/90'}
            border ${isToday ? 'border-transparent' : 'border-white/[0.08]'}
            shadow-[0_0_60px_rgba(100,140,255,0.15),0_0_120px_rgba(100,140,255,0.05)]
            max-h-[90vh] overflow-y-auto
            backdrop-blur-md
          `}
        >
          {isToday && (
            <div className="absolute top-3 left-3 z-20">
              <span className="flex items-center gap-1 font-space text-[8px] tracking-wider text-yellow-300/80">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                Today
              </span>
            </div>
          )}

          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white/80 transition-colors z-20 text-lg"
          >
            ✕
          </button>

          <div className="flex justify-between items-center mb-6 pr-10">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className="font-space text-xs tracking-wider text-blue-300/50 hover:text-blue-300/90 transition-colors disabled:opacity-20 disabled:pointer-events-none"
            >
              {t('← PREV')}
            </button>
            <div className="text-center">
              <span className="font-space text-[10px] tracking-[0.2em] text-blue-300/40 uppercase block">
                {itemId}
              </span>
              {isDayMode && (
                <span className="font-body text-[9px] text-blue-200/30 block mt-0.5">
                  {dateLabel}
                </span>
              )}
            </div>
            <button
              onClick={onNext}
              disabled={!hasNext}
              className="font-space text-xs tracking-wider text-blue-300/50 hover:text-blue-300/90 transition-colors disabled:opacity-20 disabled:pointer-events-none"
            >
              {t('NEXT →')}
            </button>
          </div>

          <div className="flex justify-center my-6">
            <MoonPhaseImage
              frameNumber={frameNumber}
              phase={displayPhase || phase!}
              size={180}
              className="shadow-[0_0_30px_rgba(200,220,255,0.15)]"
            />
          </div>

          <h2 className="font-space text-2xl font-bold text-white text-center tracking-wider mb-2">
            {t(displayName)}
          </h2>

          <div className="flex justify-center gap-3 mb-6">
            <span className="font-space text-[10px] tracking-[0.15em] px-3 py-1 rounded-full bg-white/5 text-blue-200/70 border border-white/10">
              {t('MOON')}
            </span>
            <span className="font-space text-[10px] tracking-[0.15em] px-3 py-1 rounded-full bg-white/5 text-blue-200/70 border border-white/10">
              {t(displayType).toUpperCase()}
            </span>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm font-space text-blue-200/60">
              <span>{t('Illumination')}</span>
              <span className="text-white/90">{displayIllumination}%</span>
            </div>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-300 transition-all duration-1000"
                style={{ width: `${displayIllumination}%` }}
              />
            </div>
          </div>

          <p className="text-sm leading-relaxed text-blue-200/60 font-space text-center">
            {t(displayDescription)}
          </p>

          <div className="mt-6 pt-4 border-t border-white/5 flex justify-center">
            <span className="font-space text-3xl">{displayIcon}</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalScaleIn {
          from {
            opacity: 0;
            transform: scale(0.7) translateY(30px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes spinGradient {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>,
    document.body
  );
}
