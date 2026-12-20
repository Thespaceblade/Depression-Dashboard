import type { CSSProperties } from 'react';
import { INK, type Weather as WeatherKind } from '../../mood';

/** Fluffy cloud: an ink silhouette under the same circles in white, so only the outside is outlined. */
export function Cloud({
  x,
  y,
  s = 1,
  fill = '#ffffff',
  className = '',
  style,
}: {
  x: number;
  y: number;
  s?: number;
  fill?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const puffs: [number, number, number][] = [
    [0, 8, 24],
    [28, -10, 30],
    [62, -2, 26],
    [88, 12, 20],
    [44, 16, 26],
  ];
  return (
    <g className={className} style={style}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {puffs.map(([cx, cy, r], i) => (
          <circle key={`o${i}`} cx={cx} cy={cy} r={r + 5} fill={INK} />
        ))}
        {puffs.map(([cx, cy, r], i) => (
          <circle key={`f${i}`} cx={cx} cy={cy} r={r} fill={fill} />
        ))}
        <path d="M14 0 q10 -10 22 -6" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
}

function Sun({ cx, cy, r, peek = false }: { cx: number; cy: number; r: number; peek?: boolean }) {
  const rays = Array.from({ length: 12 }, (_, i) => (i * 360) / 12);
  return (
    <g>
      <g className="sun-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {rays.map((a) => (
          <rect
            key={a}
            x={cx - 6}
            y={cy - r - 30}
            width={12}
            height={22}
            rx={6}
            fill="#ffcf3f"
            stroke={INK}
            strokeWidth={4}
            transform={`rotate(${a} ${cx} ${cy})`}
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={r} fill="#ffcf3f" stroke={INK} strokeWidth={5} />
      <circle cx={cx - r * 0.35} cy={cy - r * 0.35} r={r * 0.18} fill="#fff" opacity={0.6} />
      {!peek && (
        <g>
          <path d={`M${cx - 18} ${cy - 4} q7 -9 14 0`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d={`M${cx + 4} ${cy - 4} q7 -9 14 0`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d={`M${cx - 14} ${cy + 10} q14 14 28 0`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={cx - 22} cy={cy + 8} rx={6} ry={4} fill="#ff8fb8" opacity={0.7} />
          <ellipse cx={cx + 22} cy={cy + 8} rx={6} ry={4} fill="#ff8fb8" opacity={0.7} />
        </g>
      )}
    </g>
  );
}

export function Sparkle({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className="twinkle"
        style={{ animationDelay: `${delay}s`, transformOrigin: '0px 0px' }}
        d="M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14 Z"
        fill="#fff6c9"
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
    </g>
  );
}

function Rain({ x0, x1, y, heavy = false }: { x0: number; x1: number; y: number; heavy?: boolean }) {
  const n = heavy ? 9 : 6;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + ((x1 - x0) * (i + 0.5)) / n;
        return (
          <path
            key={i}
            className="rain-drop"
            style={{ animationDelay: `${(i * 0.37) % 1.1}s` }}
            d={`M${x} ${y} c-4 8 -5 12 0 15 c5 -3 4 -7 0 -15 z`}
            fill="#7cc4ff"
            stroke={INK}
            strokeWidth={2.5}
          />
        );
      })}
    </g>
  );
}

/** The sky over Jason: sunshine when it's going well, a thunderstorm when it isn't. */
export default function Weather({ weather, className = '' }: { weather: WeatherKind; className?: string }) {
  return (
    <svg viewBox="0 0 320 190" className={className} aria-hidden="true">
      {weather === 'sunny' && (
        <>
          <Sun cx={160} cy={96} r={46} />
          <Sparkle x={56} y={52} s={1.1} />
          <Sparkle x={270} y={40} s={0.9} delay={0.6} />
          <Sparkle x={262} y={150} s={0.7} delay={1.1} />
          <Cloud x={30} y={140} s={0.55} className="cloud-drift" />
        </>
      )}
      {weather === 'fair' && (
        <>
          <Sun cx={190} cy={80} r={42} />
          <Cloud x={70} y={118} s={1} className="cloud-drift" />
          <Sparkle x={280} y={40} s={0.8} delay={0.4} />
        </>
      )}
      {weather === 'cloudy' && (
        <>
          <Cloud x={50} y={70} s={1.05} fill="#f4f4f6" className="cloud-drift" />
          <Cloud x={170} y={110} s={0.9} fill="#e3e6ec" className="cloud-drift cloud-drift-slow" />
        </>
      )}
      {weather === 'rainy' && (
        <>
          <Rain x0={86} x1={226} y={118} />
          <Cloud x={92} y={74} s={1.25} fill="#cdd3dd" className="cloud-drift" />
        </>
      )}
      {weather === 'stormy' && (
        <>
          <Rain x0={70} x1={250} y={120} heavy />
          <path
            className="bolt-flash"
            d="M168 92 L140 140 L162 140 L148 182 L196 124 L172 124 L188 92 Z"
            fill="#ffe14d"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <Cloud x={84} y={70} s={1.4} fill="#7d8299" className="cloud-drift" />
          <Cloud x={20} y={40} s={0.6} fill="#6a6f86" className="cloud-drift cloud-drift-slow" />
        </>
      )}
    </svg>
  );
}
