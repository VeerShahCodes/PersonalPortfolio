import { seeded } from '../lib/util';

/**
 * Auto-generated "technical drawing" cover for projects without an image.
 * The drawing is seeded by the slug, so each project gets its own
 * consistent part sketch, dimensions, and title block.
 */
export function BlueprintCover({ seed, color, label }: { seed: string; color: string; label: string }) {
  const rand = seeded(seed);
  const kind = Math.floor(rand() * 3);
  const cx = 160 + rand() * 30;
  const cy = 118;
  const id = `bp-${seed.replace(/[^\w-]/g, '')}`;

  let part: React.ReactNode;
  let dimText = '';

  if (kind === 0) {
    // Flange: outer circle, bore, bolt circle.
    const R = 62 + rand() * 14;
    const bolts = 4 + Math.floor(rand() * 4);
    dimText = `Ø${(R * 0.8).toFixed(1)}`;
    part = (
      <>
        <circle cx={cx} cy={cy} r={R} />
        <circle cx={cx} cy={cy} r={R * 0.34} />
        <circle cx={cx} cy={cy} r={R * 0.68} strokeDasharray="6 4" opacity={0.5} />
        {Array.from({ length: bolts }, (_, i) => {
          const a = (i / bolts) * Math.PI * 2;
          return <circle key={i} cx={cx + Math.cos(a) * R * 0.68} cy={cy + Math.sin(a) * R * 0.68} r={R * 0.09} />;
        })}
        <line x1={cx - R - 14} y1={cy} x2={cx + R + 14} y2={cy} strokeDasharray="14 4 2 4" opacity={0.45} />
        <line x1={cx} y1={cy - R - 14} x2={cx} y2={cy + R + 14} strokeDasharray="14 4 2 4" opacity={0.45} />
        <g opacity={0.8}>
          <line x1={cx - R} y1={cy + R + 26} x2={cx + R} y2={cy + R + 26} />
          <line x1={cx - R} y1={cy + R + 20} x2={cx - R} y2={cy + R + 32} />
          <line x1={cx + R} y1={cy + R + 20} x2={cx + R} y2={cy + R + 32} />
        </g>
      </>
    );
  } else if (kind === 1) {
    // Bracket plate with holes.
    const w = 150 + rand() * 40;
    const h = 80 + rand() * 24;
    const x = cx - w / 2;
    const y = cy - h / 2;
    const holes = 2 + Math.floor(rand() * 3);
    dimText = `${(w * 0.5).toFixed(1)}`;
    part = (
      <>
        <rect x={x} y={y} width={w} height={h} rx={12} />
        <rect x={x + w * 0.3} y={y + h * 0.3} width={w * 0.4} height={h * 0.4} rx={8} strokeDasharray="5 4" opacity={0.6} />
        {Array.from({ length: holes }, (_, i) => (
          <circle key={i} cx={x + 18 + (i * (w - 36)) / Math.max(holes - 1, 1)} cy={y + 16} r={6} />
        ))}
        {Array.from({ length: holes }, (_, i) => (
          <circle key={`b${i}`} cx={x + 18 + (i * (w - 36)) / Math.max(holes - 1, 1)} cy={y + h - 16} r={6} />
        ))}
        <g opacity={0.8}>
          <line x1={x} y1={y - 18} x2={x + w} y2={y - 18} />
          <line x1={x} y1={y - 24} x2={x} y2={y - 6} />
          <line x1={x + w} y1={y - 24} x2={x + w} y2={y - 6} />
        </g>
      </>
    );
  } else {
    // Spur gear outline.
    const teeth = 12 + Math.floor(rand() * 10);
    const R = 66 + rand() * 10;
    const pts: string[] = [];
    for (let i = 0; i < teeth; i++) {
      const p = (Math.PI * 2) / teeth;
      const c = i * p;
      const seq: [number, number][] = [
        [R - 10, c - p / 2],
        [R - 10, c - p * 0.28],
        [R, c - p * 0.14],
        [R, c + p * 0.14],
        [R - 10, c + p * 0.28],
      ];
      seq.forEach(([r, a]) => pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`));
    }
    dimText = `${teeth}T  M2`;
    part = (
      <>
        <polygon points={pts.join(' ')} />
        <circle cx={cx} cy={cy} r={R - 5} strokeDasharray="6 4" opacity={0.45} />
        <polygon
          points={Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            return `${cx + Math.cos(a) * 12},${cy + Math.sin(a) * 12}`;
          }).join(' ')}
        />
        <line x1={cx - R - 14} y1={cy} x2={cx + R + 14} y2={cy} strokeDasharray="14 4 2 4" opacity={0.45} />
        <line x1={cx} y1={cy - R - 14} x2={cx} y2={cy + R + 14} strokeDasharray="14 4 2 4" opacity={0.45} />
      </>
    );
  }

  return (
    <svg className="blueprint" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <pattern id={`${id}-g`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke={color} strokeOpacity="0.12" strokeWidth="0.6" />
        </pattern>
        <radialGradient id={`${id}-r`} cx="40%" cy="45%" r="75%">
          <stop offset="0" stopColor={color} stopOpacity="0.22" />
          <stop offset="1" stopColor={color} stopOpacity="0.02" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-r)`} />
      <rect width="400" height="250" fill={`url(#${id}-g)`} />
      <g className={`bp-part ${kind === 2 ? 'bp-gear' : ''}`} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round">
        {part}
      </g>
      <text x={cx} y={kind === 1 ? 72 : 236} fill={color} fontSize="11" textAnchor="middle" className="bp-text">
        {dimText}
      </text>
      <g transform="translate(282 186)" fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="0.8">
        <rect width="104" height="44" />
        <line x1="0" y1="22" x2="104" y2="22" />
        <line x1="52" y1="22" x2="52" y2="44" />
        <text x="6" y="15" fill={color} stroke="none" fontSize="8" className="bp-text" textLength={label.length > 13 ? 92 : undefined} lengthAdjust="spacingAndGlyphs">
          {label.toUpperCase().slice(0, 18)}
        </text>
        <text x="6" y="36" fill={color} stroke="none" fontSize="7.5" className="bp-text" opacity="0.8">
          SCALE 1:1
        </text>
        <text x="58" y="36" fill={color} stroke="none" fontSize="7.5" className="bp-text" opacity="0.8">
          REV A
        </text>
      </g>
    </svg>
  );
}
