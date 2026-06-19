import type { MoonPhase } from '../types';
import MoonPhaseImage from './MoonPhaseImage';
import { getCardFrameNumber } from '../utils/moonCalc';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  phase: MoonPhase;
  onClick: (phase: MoonPhase) => void;
}

const typeColors: Record<string, string> = {
  Dark: 'from-gray-900/90 to-space-darkest/90',
  Crescent: 'from-space-light/90 to-space-dark/90',
  Quarter: 'from-space-accent/90 to-space-medium/90',
  Gibbous: 'from-blue-800/90 to-space-light/90',
  Full: 'from-blue-600/90 to-space-accent/90',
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
        bg-gradient-to-b ${typeColors[phase.type] || 'from-space-medium/90 to-space-dark/90'}
        rounded-xl p-[1px]
        transition-all duration-500 ease-out
        hover:translate-y-[-10px]
        hover:shadow-[0_0_40px_rgba(100,140,255,0.25),0_0_80px_rgba(100,140,255,0.1)]
        active:scale-95
        overflow-visible
      `}
    >
      <div className="relative rounded-[11px] p-4 md:p-5 bg-space-darkest/40 backdrop-blur-sm overflow-hidden h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />

        <div className="absolute -inset-[1px] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(100,140,255,0.4) 0%, transparent 40%, transparent 60%, rgba(100,140,255,0.2) 100%)',
          }}
        />

        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-blue-400/0 group-hover:border-blue-400/30 transition-colors duration-500 rounded-tl-xl pointer-events-none" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-blue-400/0 group-hover:border-blue-400/30 transition-colors duration-500 rounded-tr-xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-blue-400/0 group-hover:border-blue-400/30 transition-colors duration-500 rounded-bl-xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-blue-400/0 group-hover:border-blue-400/30 transition-colors duration-500 rounded-br-xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-2 md:mb-3">
            <span className="font-space text-[9px] md:text-[10px] tracking-[0.2em] text-blue-300/60 uppercase">
              {t(phase.type)}
            </span>
            <span className="font-body text-[9px] md:text-[10px] tracking-[0.15em] text-white/30">
              #{String(phase.id).padStart(2, '0')}
            </span>
          </div>

          <div className="relative flex justify-center my-3 md:my-4">
            <div className="absolute inset-0 bg-blue-400/5 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500 scale-50 group-hover:scale-100" />
            <div className="relative transition-transform duration-500 group-hover:scale-110">
              <MoonPhaseImage
                frameNumber={frameNumber}
                phase={phase}
                size={90}
              />
            </div>
          </div>

          <h2 className="font-space text-base md:text-lg font-bold text-white text-center tracking-wider mb-1">
            {t(phase.name)}
          </h2>

          <div className="flex justify-center gap-2 mb-3 md:mb-4">
            <span className="font-body text-[8px] md:text-[9px] tracking-[0.15em] px-2 md:px-3 py-1 rounded-full bg-white/5 text-blue-200/70 border border-white/5 backdrop-blur-sm">
              {t('MOON')}
            </span>
            <span className="font-body text-[8px] md:text-[9px] tracking-[0.15em] px-2 md:px-3 py-1 rounded-full bg-white/5 text-blue-200/70 border border-white/5 backdrop-blur-sm">
              {t(phase.type).toUpperCase()}
            </span>
          </div>

          <div className="space-y-1.5 md:space-y-2">
            <div className="flex justify-between font-body text-[10px] md:text-[11px] text-blue-200/60">
              <span>{t('Illumination')}</span>
              <span className="text-white/80">{phase.illumination}%</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-200 transition-all duration-1000"
                style={{ width: `${phase.illumination}%` }}
              />
            </div>
          </div>

          <p className="mt-2 md:mt-3 font-body text-[10px] md:text-[11px] leading-relaxed text-blue-200/50 line-clamp-2">
            {t(phase.description)}
          </p>
        </div>

        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(100, 140, 255, 0.06) 0%, transparent 60%)',
          }}
        />

        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-50 transition-opacity duration-300">
          <span className="font-space text-[8px] tracking-wider text-blue-300">+</span>
        </div>
      </div>
    </div>
  );
}
