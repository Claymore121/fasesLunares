import { useState } from 'react';
import MoonPhaseSVG from './MoonPhaseSVG';
import type { MoonPhase } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  frameNumber: number;
  phase: MoonPhase;
  size?: number;
  className?: string;
}

export default function MoonPhaseImage({ frameNumber, phase, size = 110, className = '' }: Props) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);

  const url = `https://svs.gsfc.nasa.gov/vis/a000000/a005500/a005587/frames/730x730_1x1_30p/moon.${String(frameNumber).padStart(4, '0')}.jpg`;

  if (failed) {
    const svgPhase = (phase.illumination / 100) * (phase.id <= 5 ? -1 : 1);
    return <MoonPhaseSVG phase={svgPhase} size={size} />;
  }

  return (
    <img
      src={url}
      alt={t(phase.name)}
      className={`rounded-full ${className}`}
      style={{ width: size, height: size, objectFit: 'cover' }}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}
