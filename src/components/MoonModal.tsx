import { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import type { MoonPhase } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import MoonPhaseImage from './MoonPhaseImage';
import { getCardFrameNumber } from '../utils/moonCalc';

interface Props {
  phase: MoonPhase;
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

export default function MoonModal({ phase, onClose, onPrev, onNext, hasPrev, hasNext }: Props) {
  const { t } = useLanguage();
  const frameNumber = getCardFrameNumber(phase.id);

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
          bg-gradient-to-b ${typeColors[phase.type] || 'from-space-medium to-space-dark'}
          rounded-2xl p-6 md:p-8
          border border-white/10
          shadow-[0_0_60px_rgba(100,140,255,0.15)]
          max-h-[90vh] overflow-y-auto
        `}
        style={{ animation: 'modalScaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}
      >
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
          <span className="font-space text-[10px] tracking-[0.2em] text-blue-300/40 uppercase">
            #{String(phase.id).padStart(2, '0')}
          </span>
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
            phase={phase}
            size={180}
            className="shadow-[0_0_30px_rgba(200,220,255,0.15)]"
          />
        </div>

        <h2 className="font-space text-2xl font-bold text-white text-center tracking-wider mb-2">
          {t(phase.name)}
        </h2>

        <div className="flex justify-center gap-3 mb-6">
          <span className="font-space text-[10px] tracking-[0.15em] px-3 py-1 rounded-full bg-white/5 text-blue-200/70 border border-white/10">
            {t('MOON')}
          </span>
          <span className="font-space text-[10px] tracking-[0.15em] px-3 py-1 rounded-full bg-white/5 text-blue-200/70 border border-white/10">
            {t(phase.type).toUpperCase()}
          </span>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm font-space text-blue-200/60">
            <span>{t('Illumination')}</span>
            <span className="text-white/90">{phase.illumination}%</span>
          </div>
          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-300 transition-all duration-1000"
              style={{ width: `${phase.illumination}%` }}
            />
          </div>
        </div>

        <p className="text-sm leading-relaxed text-blue-200/60 font-space text-center">
          {t(phase.description)}
        </p>

        <div className="mt-6 pt-4 border-t border-white/5 flex justify-center">
          <span className="font-space text-3xl">{phase.icon}</span>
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
      `}</style>
    </div>,
    document.body
  );
}
