import type { MoonPhase } from '../types';

export const moonPhases: MoonPhase[] = [
  { id: 1,  name: 'New Moon',        type: 'Dark',     phase: 0,    illumination: 0,   description: 'The moon is completely dark, hidden between Earth and the Sun.',                                      color: '#1a1a2e', icon: '🌑' },
  { id: 2,  name: 'Waxing Crescent', type: 'Crescent', phase: 0.25, illumination: 12.5, description: 'A sliver of light appears on the right side of the moon.',                                        color: '#16213e', icon: '🌒' },
  { id: 3,  name: 'First Quarter',   type: 'Quarter',  phase: 0.5,  illumination: 50,   description: 'Half of the moon is visible from Earth, forming a right angle with the Sun.',                       color: '#0f3460', icon: '🌓' },
  { id: 4,  name: 'Waxing Gibbous',  type: 'Gibbous',  phase: 0.75, illumination: 75,   description: 'More than half lit, approaching the full moon stage.',                                              color: '#1a3a5c', icon: '🌔' },
  { id: 5,  name: 'Full Moon',       type: 'Full',     phase: 0,    illumination: 100,  description: 'The entire face of the moon is illuminated by the Sun.',                                           color: '#2a4a7c', icon: '🌕' },
  { id: 6,  name: 'Waning Gibbous',  type: 'Gibbous',  phase: 0.25, illumination: 75,   description: 'The illuminated area begins to shrink on the left side.',                                           color: '#1a3a5c', icon: '🌖' },
  { id: 7,  name: 'Last Quarter',    type: 'Quarter',  phase: 0.5,  illumination: 50,   description: 'The left half of the moon is visible, opposite to the First Quarter.',                               color: '#0f3460', icon: '🌗' },
  { id: 8,  name: 'Waning Crescent', type: 'Crescent', phase: 0.75, illumination: 12.5, description: 'A thin sliver of light remains on the left side before the cycle repeats.',                          color: '#16213e', icon: '🌘' },
];
