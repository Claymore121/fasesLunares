import { getMoonIllumination } from 'suncalc';
import type { CalendarDay } from '../types';

export const SVS_BASE = 'https://svs.gsfc.nasa.gov/vis/a000000/a005500/a005587/frames';

export const PHASE_INFO: { name: string; type: string; icon: string; description: string; color: string }[] = [
  { name: 'New Moon',       type: 'Dark',     icon: '🌑', description: 'The moon is completely dark, hidden between Earth and the Sun.',                                      color: '#1a1a2e' },
  { name: 'Waxing Crescent',type: 'Crescent', icon: '🌒', description: 'A sliver of light appears on the right side of the moon.',                                        color: '#16213e' },
  { name: 'First Quarter',  type: 'Quarter',  icon: '🌓', description: 'Half of the moon is visible from Earth, forming a right angle with the Sun.',                       color: '#0f3460' },
  { name: 'Waxing Gibbous', type: 'Gibbous',  icon: '🌔', description: 'More than half lit, approaching the full moon stage.',                                              color: '#1a3a5c' },
  { name: 'Full Moon',      type: 'Full',     icon: '🌕', description: 'The entire face of the moon is illuminated by the Sun.',                                           color: '#2a4a7c' },
  { name: 'Waning Gibbous', type: 'Gibbous',  icon: '🌖', description: 'The illuminated area begins to shrink on the left side.',                                           color: '#1a3a5c' },
  { name: 'Last Quarter',   type: 'Quarter',  icon: '🌗', description: 'The left half of the moon is visible, opposite to the First Quarter.',                               color: '#0f3460' },
  { name: 'Waning Crescent',type: 'Crescent',  icon: '🌘', description: 'A thin sliver of light remains on the left side before the cycle repeats.',                          color: '#16213e' },
];

export function getFrameNumber(date: Date): number {
  const start = Date.UTC(date.getFullYear(), 0, 1, 0, 0, 0);
  const diff = date.getTime() - start;
  const hoursSinceStart = Math.floor(diff / 3600000);
  return hoursSinceStart + 1;
}

export function getSVSImageUrl(frame: number, size: 216 | 730 = 730): string {
  const padded = String(frame).padStart(4, '0');
  return `${SVS_BASE}/${size}x${size}_1x1_30p/moon.${padded}.jpg`;
}

export function getPhaseIndex(phaseValue: number): number {
  const i = Math.round((phaseValue % 1) * 8) % 8;
  return i;
}

export function getPhaseData(phaseValue: number) {
  return PHASE_INFO[getPhaseIndex(phaseValue)];
}

export function getMoonData(date: Date) {
  const illum = getMoonIllumination(date);
  const noon = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12, 0, 0));
  const frame = getFrameNumber(noon);
  const idx = getPhaseIndex(illum.phase);
  const info = PHASE_INFO[idx];
  return {
    illumination: Math.round(illum.fraction * 10000) / 100,
    phaseValue: illum.phase,
    name: info.name,
    type: info.type,
    icon: info.icon,
    description: info.description,
    color: info.color,
    phaseName: info.name,
    phaseType: info.type,
    phaseIcon: info.icon,
    frameNumber: frame,
    svsImageUrl: getSVSImageUrl(frame),
  };
}

export function generateMonthCalendar(year: number, month: number): CalendarDay[] {
  const now = new Date();
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));

  const firstDay = new Date(Date.UTC(year, month, 1));
  const lastDay = new Date(Date.UTC(year, month + 1, 0));
  const startPad = firstDay.getUTCDay();

  const days: CalendarDay[] = [];

  for (let i = startPad - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(year, month, -i));
    const data = getMoonData(d);
    days.push({
      date: d,
      day: d.getUTCDate(),
      month: d.getUTCMonth(),
      year: d.getUTCFullYear(),
      ...data,
      isToday: false,
      isCurrentMonth: false,
    });
  }

  for (let d = 1; d <= lastDay.getUTCDate(); d++) {
    const date = new Date(Date.UTC(year, month, d));
    const data = getMoonData(date);
    const isToday = date.getTime() === today.getTime();
    days.push({
      date,
      day: d,
      month,
      year,
      ...data,
      isToday,
      isCurrentMonth: true,
    });
  }

  const remaining = 7 - (days.length % 7);
  if (remaining < 7) {
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(Date.UTC(year, month + 1, i));
      const data = getMoonData(d);
      days.push({
        date: d,
        day: d.getUTCDate(),
        month: d.getUTCMonth(),
        year: d.getUTCFullYear(),
        ...data,
        isToday: false,
        isCurrentMonth: false,
      });
    }
  }

  return days;
}

export function getTodayMoonData() {
  const now = new Date();
  return getMoonData(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

export function getCardFrameNumber(phaseId: number): number {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const targetPhaseValue = (phaseId - 1) / 8;

  const phaseDiff = (a: number, b: number) => {
    const d = Math.abs(a - b);
    return Math.min(d, 1 - d);
  };

  let bestDay = 1;
  let bestDiff = Infinity;

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(Date.UTC(year, month, day, 12, 0, 0));
    const illum = getMoonIllumination(date);
    const diff = phaseDiff(illum.phase, targetPhaseValue);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestDay = day;
    }
  }

  const bestDate = new Date(Date.UTC(year, month, bestDay, 12, 0, 0));
  return getFrameNumber(bestDate);
}
