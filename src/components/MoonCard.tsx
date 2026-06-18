import type { MoonPhase } from '../types';
import MoonPhaseImage from './MoonPhaseImage';
import { getCardFrameNumber } from '../utils/moonCalc';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  phase: MoonPhase;
  onClick: (phase: MoonPhase) => void;
}

const typeColors: Record<string, string> = {
  Dark: 'from-gray-900 to-space-darkest',
  Crescent: 'from-space-light to-space-dark',
  Quarter: 'from-space-accent to-space-medium',
  Gibbous: 'from-blue-800 to-space-light',
  Full: 'from-blue-600 to-space-accent',
};

export default function MoonCard({ phase, onClick }: Props) {
  const { t } = useLanguage();
  const frameNumber = getCardFrameNumber(phase.id);

  return (
    <div
      onClick={() => onClick(phase)}
      className={`
        relative group cursor-pointer
        w-full max-w-[280px] mx-auto
        bg-gradient-to-b ${typeColors[phase.type] || 'from-space-medium to-space-dark'}
        rounded-xl p-4 md:p-5
        border border-white/5
        transition-all duration-300 ease-out
        hover:translate-y-[-8px]
        hover:border-blue-400/30
        hover:shadow-[0_0_30px_rgba(100,140,255,0.3)]
        overflow-hidden
        active:scale-95
      `}
    >
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-2 md:mb-3">
          <span className="font-space text-[9px] md:text-[10px] tracking-[0.2em] text-blue-300/60 uppercase">
            {t(phase.type)}
          </span>
          <span className="font-space text-[9px] md:text-[10px] tracking-[0.15em] text-white/30">
            #{String(phase.id).padStart(2, '0')}
          </span>
        </div>

        <div className="flex justify-center my-3 md:my-4 transition-transform duration-500 group-hover:scale-105">
          <MoonPhaseImage
            frameNumber={frameNumber}
            phase={phase}
            size={90}
          />
        </div>

        <h2 className="font-space text-base md:text-lg font-bold text-white text-center tracking-wider mb-1">
          {t(phase.name)}
        </h2>

        <div className="flex justify-center gap-2 mb-3 md:mb-4">
          <span className="font-space text-[8px] md:text-[9px] tracking-[0.15em] px-2 md:px-3 py-1 rounded-full bg-white/5 text-blue-200/70 border border-white/5">
            {t('MOON')}
          </span>
          <span className="font-space text-[8px] md:text-[9px] tracking-[0.15em] px-2 md:px-3 py-1 rounded-full bg-white/5 text-blue-200/70 border border-white/5">
            {t(phase.type).toUpperCase()}
          </span>
        </div>

        <div className="space-y-1.5 md:space-y-2">
          <div className="flex justify-between text-[10px] md:text-[11px] font-space text-blue-200/60">
            <span>{t('Illumination')}</span>
            <span className="text-white/80">{phase.illumination}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-300 transition-all duration-700"
              style={{ width: `${phase.illumination}%` }}
            />
          </div>
        </div>

        <p className="mt-2 md:mt-3 text-[10px] md:text-[11px] leading-relaxed text-blue-200/50 font-space line-clamp-2">
          {t(phase.description)}
        </p>
      </div>

      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(100, 140, 255, 0.08) 0%, transparent 70%)',
        }}
      />

      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-40 transition-opacity duration-300">
        <span className="font-space text-[8px] tracking-wider text-blue-300">+</span>
      </div>
    </div>
  );
}
