interface Props {
  phase: number;
  size?: number;
}

export default function MoonPhaseSVG({ phase, size = 120 }: Props) {
  const r = size / 2;
  const cx = r;
  const cy = r;

  const clipPathId = `moon-clip-${phase}`;
  const gradId = `moon-grad-${phase}`;

  const shadowX = phase * r * 1.8;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <clipPath id={clipPathId}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e8e8e8" />
          <stop offset="60%" stopColor="#c0c0c0" />
          <stop offset="100%" stopColor="#808080" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r={r + 1} fill="none" stroke="rgba(200, 220, 255, 0.2)" strokeWidth={1} />

      <circle cx={cx} cy={cy} r={r} fill={`url(#${gradId})`} />

      <g clipPath={`url(#${clipPathId})`}>
        <circle cx={cx + shadowX} cy={cy} r={r} fill="#0a0e27" />

        <circle
          cx={cx + shadowX}
          cy={cy}
          r={r - 4}
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth={2}
        />
      </g>

      {Math.abs(phase) < 0.9 && (
        Array.from({ length: 3 }).map((_, i) => (
          <circle
            key={i}
            cx={cx + (i - 1) * 12}
            cy={cy - 8}
            r={1.5}
            fill="rgba(100, 140, 255, 0.15)"
          />
        ))
      )}
    </svg>
  );
}
