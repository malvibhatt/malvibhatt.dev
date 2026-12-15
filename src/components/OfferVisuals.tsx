/**
 * Three small looping diagrams, one per claim in the Offer band.
 *
 * Deliberately schematic rather than literal screenshots: they explain the
 * shape of the work to someone who has never seen the product. Pure inline
 * SVG driven by CSS keyframes (see index.css), so there is no raster weight,
 * no network request, and they stay crisp at any size. Animation classes are
 * neutralised under prefers-reduced-motion.
 */

const INK = 'var(--color-ink)';
const RULE = 'var(--color-rule)';
const MUTED = 'var(--color-muted)';
const ACCENT = 'var(--color-accent)';
const BAND = 'var(--color-band)';

const frame = {
  viewBox: '0 0 320 148',
  className: 'w-full h-auto',
  role: 'img' as const,
};

/* 01 - live maps and real-time dashboards.
   A sparkline redraws itself while map pins pulse beside it. */
export function VisualLiveData() {
  const line = 'M 22 108 L 50 92 L 78 98 L 106 70 L 134 78 L 162 48 L 182 56';
  const area = `${line} L 182 124 L 22 124 Z`;

  return (
    <svg {...frame} aria-label="A live chart redrawing itself next to pulsing map markers">
      <rect x="1" y="1" width="318" height="146" rx="11" fill={BAND} stroke={RULE} />

      {/* live indicator */}
      <circle cx="22" cy="24" r="3.5" fill={ACCENT} className="ov-blink" />
      <rect x="33" y="20" width="44" height="7" rx="3.5" fill={MUTED} opacity="0.4" />

      {/* chart gridlines */}
      {[52, 80, 108].map((y) => (
        <line key={y} x1="22" y1={y} x2="182" y2={y} stroke={RULE} strokeWidth="1" />
      ))}

      <path d={area} fill={ACCENT} opacity="0.1" className="ov-area" />
      <path
        d={line}
        fill="none"
        stroke={ACCENT}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ov-draw"
        style={{ ['--len' as string]: 260 }}
      />

      {/* divider */}
      <line x1="204" y1="20" x2="204" y2="128" stroke={RULE} />

      {/* map area with pulsing markers */}
      <rect x="220" y="20" width="80" height="108" rx="8" fill="var(--color-surface)" stroke={RULE} />
      {[
        { cx: 243, cy: 46, d: '0s' },
        { cx: 276, cy: 64, d: '0.6s' },
        { cx: 252, cy: 92, d: '1.2s' },
        { cx: 283, cy: 108, d: '1.8s' },
      ].map((p) => (
        <g key={`${p.cx}-${p.cy}`}>
          <circle cx={p.cx} cy={p.cy} fill={ACCENT} className="ov-ping" style={{ animationDelay: p.d }} />
          <circle cx={p.cx} cy={p.cy} r="3" fill={ACCENT} />
        </g>
      ))}
    </svg>
  );
}

/* 02 - shared building blocks feeding several teams.
   Tokens flow out of one source into three independent apps. */
export function VisualSharedBuild() {
  const lanes = [78, 160, 242];

  return (
    <svg {...frame} aria-label="One shared set of components feeding three separate team applications">
      <rect x="1" y="1" width="318" height="146" rx="11" fill={BAND} stroke={RULE} />

      {/* the shared source */}
      <rect x="98" y="18" width="124" height="34" rx="8" fill="var(--color-surface)" stroke={ACCENT} strokeWidth="1.5" />
      {[112, 130, 148].map((x) => (
        <rect key={x} x={x} y="29" width="12" height="12" rx="3" fill={ACCENT} opacity="0.85" />
      ))}
      <rect x="168" y="32" width="40" height="6" rx="3" fill={MUTED} opacity="0.45" />

      {/* bus and drops */}
      <path d="M 160 52 L 160 64" stroke={RULE} strokeWidth="1.5" />
      <path d="M 78 64 L 242 64" stroke={RULE} strokeWidth="1.5" />
      {lanes.map((x) => (
        <path key={x} d={`M ${x} 64 L ${x} 96`} stroke={RULE} strokeWidth="1.5" />
      ))}

      {/* tokens travelling down each lane */}
      {lanes.map((x, i) => (
        <rect
          key={`t-${x}`}
          x={x - 4}
          y="62"
          width="8"
          height="8"
          rx="2"
          fill={ACCENT}
          className="ov-flow"
          style={{ animationDelay: `${i * 0.28}s` }}
        />
      ))}

      {/* the three receiving apps */}
      {lanes.map((x, i) => (
        <g key={`app-${x}`} className="ov-land" style={{ animationDelay: `${i * 0.28}s` }}>
          <rect x={x - 32} y="96" width="64" height="38" rx="7" fill="var(--color-surface)" stroke={RULE} />
          <rect x={x - 22} y="106" width="44" height="5" rx="2.5" fill={INK} opacity="0.5" />
          <rect x={x - 22} y="116" width="30" height="5" rx="2.5" fill={MUTED} opacity="0.45" />
        </g>
      ))}
    </svg>
  );
}

/* 03 - AI doing the repetitive part.
   A sweep passes down a task list and each row completes behind it. */
export function VisualAIAssist() {
  const rows = [34, 68, 102];

  return (
    <svg {...frame} aria-label="An assistant working down a list of tasks, completing each one in turn">
      <rect x="1" y="1" width="318" height="146" rx="11" fill={BAND} stroke={RULE} />

      {/* the sweep */}
      <rect x="18" y="26" width="284" height="26" rx="7" fill={ACCENT} opacity="0.07" className="ov-sweep" />

      {rows.map((y, i) => (
        <g key={y}>
          <rect x="18" y={y} width="284" height="26" rx="7" fill="var(--color-surface)" stroke={RULE} />

          {/* checkbox, empty then filled */}
          <rect x="29" y={y + 7} width="12" height="12" rx="3.5" fill="none" stroke={MUTED} opacity="0.5" />
          <g className="ov-fill" style={{ animationDelay: `${i * 0.5}s`, transformOrigin: `35px ${y + 13}px` }}>
            <rect x="29" y={y + 7} width="12" height="12" rx="3.5" fill={ACCENT} />
            <path
              d={`M 31.5 ${y + 13} L 34.3 ${y + 16} L 38.6 ${y + 10}`}
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ov-tick"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          </g>

          <rect x="52" y={y + 10} width={[150, 190, 120][i]} height="6" rx="3" fill={INK} opacity="0.32" />
        </g>
      ))}
    </svg>
  );
}
