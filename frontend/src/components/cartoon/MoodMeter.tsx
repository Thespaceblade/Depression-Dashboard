import { useEffect, useState } from 'react';
import { INK } from '../../mood';

const CX = 130;
const CY = 128;
const R = 96;
const SEGMENTS = ['#ffcf3f', '#9be7a8', '#e8e2d4', '#9fc9ff', '#9a8cff'];

const point = (deg: number, r = R) => {
  const t = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(t), CY + r * Math.sin(t)];
};

const arc = (a0: number, a1: number, r = R) => {
  const [x0, y0] = point(a0, r);
  const [x1, y1] = point(a1, r);
  return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
};

/** Cartoon gauge from "peachy" (0) to "doomed" (100). The needle swings in on load. */
export default function MoodMeter({ score, className = '' }: { score: number; className?: string }) {
  const target = -90 + Math.max(0, Math.min(100, score)) * 1.8;
  const [angle, setAngle] = useState(-90);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setAngle(target));
    return () => window.cancelAnimationFrame(id);
  }, [target]);

  return (
    <svg viewBox="0 0 260 170" className={className} role="img" aria-label={`Mood-o-meter at ${score.toFixed(1)} out of 100`}>
      <path d={arc(180, 360)} fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" />
      {SEGMENTS.map((c, i) => (
        <path key={c} d={arc(180 + i * 36 + (i ? 1.5 : 0), 180 + (i + 1) * 36 - (i < 4 ? 1.5 : 0))} fill="none" stroke={c} strokeWidth={26} strokeLinecap={i === 0 || i === 4 ? 'round' : 'butt'} />
      ))}
      {Array.from({ length: 11 }, (_, i) => {
        const [x0, y0] = point(180 + i * 18, R - 22);
        const [x1, y1] = point(180 + i * 18, R - (i % 5 === 0 ? 34 : 29));
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={INK} strokeWidth={3} strokeLinecap="round" />;
      })}
      <g className="meter-needle" style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${CX}px ${CY}px` }}>
        <path d={`M${CX - 7} ${CY} L${CX} ${CY - 78} L${CX + 7} ${CY} Z`} fill="#ff5d4a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <circle cx={CX} cy={CY} r={13} fill="#fff6e6" stroke={INK} strokeWidth={5} />
      <text x={22} y={166} fontFamily="Gaegu, cursive" fontSize="17" fontWeight="700" fill={INK}>
        peachy
      </text>
      <text x={238} y={166} textAnchor="end" fontFamily="Gaegu, cursive" fontSize="17" fontWeight="700" fill={INK}>
        doomed
      </text>
    </svg>
  );
}
