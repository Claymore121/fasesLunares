# AGENTS.md

## Commands
- **Dev server:** `node node_modules/vite/bin/vite.js`
- **Build:** `node node_modules/typescript/bin/tsc --noEmit && node node_modules/vite/bin/vite.js build`
- `node` is not in PATH in cmd.exe — always use full path to node_modules binaries

## Project
- Vite 6 + React 19 + TS 5.7 + Tailwind 3.4 + PostCSS
- `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true` in tsconfig
- Default lang: Spanish (src/i18n/LanguageContext.tsx). Toggle via custom context, not i18next
- Moon calc uses `suncalc` (synchronous, no API). SVS NASA images ID 5587 for moon photos
- Font: Orbitron via Google Fonts, applied via `font-space` Tailwind class

## Structure
- `src/data/moonPhases.ts` — 8 static MoonPhase entries (source of truth for names, types, icons, descriptions)
- `src/utils/moonCalc.ts` — phase calculations, SVS frame/URL generation, calendar generation
- `src/i18n/translations.ts` — flat EN→ES dictionary. `t(text)` in components wraps every user-facing string
- `src/components/` — `MoonGrid` (orchestrator), `MoonCard`, `MoonModal` (portal), `MoonCalendar`, `MoonPhaseImage` (SVS+SVG fallback), `MoonPhaseSVG`, `StarField` (canvas)
- Mobile <640px: horizontal scroll-snap carousel; sm+: 2/4-column grid

## Quirks
- Calendar `isToday` comparison uses UTC midnight dates (not local) — see `generateMonthCalendar`
- `getCardFrameNumber(phaseId)` scans all month days with circular phase distance for best SVS frame match
- SVG fallback formula: `(illumination / 100) * (id <= 5 ? -1 : 1)` — negative = waxing (shadow pushes left)
- SVS URL pattern: `https://svs.gsfc.nasa.gov/vis/a000000/a005500/a005587/frames/730x730_1x1_30p/moon.{frame4}.jpg`
