import { AnimatedNumber } from './AnimatedNumber';

const COLORS: Record<string, [string, string]> = {
  health: ['#a1cbee', '#377aa1'],
  happiness: ['#ddb8cb', '#d96a8a'],
  stress: ['#a1cbee', '#d96a8a'],
};

/**
 * Circular SVG gauge meter for the play-field HUD. `value` 0–100 fills the ring.
 * Stress reads "danger as it fills"; health/happiness "danger as they empty".
 */
export function CircularGauge({
  kind,
  label,
  value,
  size = 76,
  hint,
}: {
  kind: 'health' | 'happiness' | 'stress';
  label: string;
  value: number;
  size?: number;
  hint?: string;
}) {
  const stroke = 7;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const offset = c * (1 - pct / 100);
  const [from, to] = COLORS[kind];
  const gid = `g-${kind}`;

  return (
    <div className={`gauge gauge-${kind}`} tabIndex={0}>
      {hint && <div className="gauge-tip">{hint}</div>}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 0.55s cubic-bezier(0.2,0.8,0.2,1)' }}
        />
      </svg>
      <div className="gauge-center">
        <AnimatedNumber value={pct} className="gauge-val" />
      </div>
      <div className="gauge-label">{label}</div>
    </div>
  );
}
