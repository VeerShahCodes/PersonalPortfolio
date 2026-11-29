import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../content/profile';
import { sections } from '../content/sections';

/* ----------------------------------------------------------------------------
 *  Purely decorative CAD-style ornaments. Turn them all off with
 *  `decorations: false` in src/content/theme.ts.
 * ------------------------------------------------------------------------- */

const C = 100; // centre of the 200×200 drawing
const enabled = sections.filter((s) => s.enabled);

const ring = (r: number, n: number, rr: number, phase = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + phase;
    return <circle key={i} cx={C + Math.cos(a) * r} cy={C + Math.sin(a) * r} r={rr} />;
  });

const centerlines = (
  <g className="decor-center">
    <line x1={C} y1={0} x2={C} y2={200} />
    <line x1={0} y1={C} x2={200} y2={C} />
  </g>
);

function gearPoints(teeth: number, ro: number, rr: number) {
  const pts: string[] = [];
  const p = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const c = i * p;
    (
      [
        [rr, c - p / 2],
        [rr, c - p * 0.28],
        [ro, c - p * 0.14],
        [ro, c + p * 0.14],
        [rr, c + p * 0.28],
      ] as const
    ).forEach(([r, a]) => pts.push(`${(C + Math.cos(a) * r).toFixed(1)},${(C + Math.sin(a) * r).toFixed(1)}`));
  }
  return pts.join(' ');
}

const hexPoints = (r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    return `${C + Math.cos(a) * r},${C + Math.sin(a) * r}`;
  }).join(' ');

/** Each part: the drawing, plus a callout like you'd see on a print. */
const PARTS = [
  {
    callout: '24T  M8',
    draw: (
      <>
        <polygon points={gearPoints(24, 92, 80)} />
        <circle cx={C} cy={C} r={58} className="decor-dash" />
        {ring(46, 6, 12)}
        <polygon points={hexPoints(14)} className="decor-accent" />
        {centerlines}
      </>
    ),
  },
  {
    callout: '6X Ø16 ON Ø130 BC',
    draw: (
      <>
        <circle cx={C} cy={C} r={92} />
        <circle cx={C} cy={C} r={36} />
        <circle cx={C} cy={C} r={65} className="decor-dash" />
        {ring(65, 6, 9)}
        <circle cx={C} cy={C} r={8} className="decor-accent" />
        {centerlines}
      </>
    ),
  },
  {
    callout: '6205-2RS',
    draw: (
      <>
        <circle cx={C} cy={C} r={92} />
        <circle cx={C} cy={C} r={76} />
        <circle cx={C} cy={C} r={44} />
        <circle cx={C} cy={C} r={30} className="decor-accent" />
        {ring(60, 11, 11)}
        {centerlines}
      </>
    ),
  },
  {
    callout: 'M24 × 3',
    draw: (
      <>
        <polygon points={hexPoints(90)} />
        <circle cx={C} cy={C} r={78} className="decor-dash" />
        <circle cx={C} cy={C} r={44} />
        <circle cx={C} cy={C} r={52} className="decor-dash decor-accent" />
        {centerlines}
      </>
    ),
  },
];

/** A part drawing that sits in a section's margin and turns as you scroll past. */
export function SectionDecor({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const side = index % 2 === 0 ? 'right' : 'left';
  const dir = side === 'right' ? 1 : -1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-50 * dir, 50 * dir]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const part = PARTS[index % PARTS.length];

  return (
    <div ref={ref} className={`decor decor-${side}`} aria-hidden>
      <motion.svg viewBox="-10 -10 220 220" className="decor-part" style={{ rotate, y }}>
        {part.draw}
      </motion.svg>
      <motion.span className="decor-callout mono" style={{ y }}>
        <span className="decor-leader" />
        {part.callout}
      </motion.span>
    </div>
  );
}

/** Ruler rails on the left and right edges of wide screens. */
export function EdgeRails() {
  const { scrollY, scrollYProgress } = useScroll();
  const rulerY = useTransform(scrollY, (v) => `${-v * 0.5}px`);
  const readout = useRef<HTMLSpanElement>(null);
  const [sheet, setSheet] = useState(0);

  useMotionValueEvent(scrollY, 'change', (v) => {
    if (readout.current) readout.current.textContent = `Y ${String(Math.round(v)).padStart(5, '0')}`;
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = enabled.findIndex((s) => s.id === e.target.id);
          setSheet(i + 1);
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', ...enabled.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="rails" aria-hidden>
      <div className="rail rail-left">
        <motion.div className="ruler" style={{ backgroundPositionY: rulerY }} />
        <span className="rail-text mono" ref={readout}>
          Y 00000
        </span>
      </div>
      <div className="rail rail-right">
        <span className="rail-text mono">
          {profile.fullName} · Engineering portfolio · Rev A
        </span>
        <div className="rail-progress">
          <motion.div className="rail-progress-fill" style={{ scaleY: scrollYProgress }} />
        </div>
        <span className="rail-text mono">
          Sheet {pad(sheet)} / {pad(enabled.length)}
        </span>
      </div>
    </div>
  );
}
