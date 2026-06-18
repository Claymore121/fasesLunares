export interface MoonPhase {
  id: number;
  name: string;
  type: string;
  phase: number;
  illumination: number;
  description: string;
  color: string;
  icon: string;
}

export interface CalendarDay {
  date: Date;
  day: number;
  month: number;
  year: number;
  illumination: number;
  phaseValue: number;
  phaseName: string;
  phaseType: string;
  phaseIcon: string;
  frameNumber: number;
  svsImageUrl: string;
  isToday: boolean;
  isCurrentMonth: boolean;
}
