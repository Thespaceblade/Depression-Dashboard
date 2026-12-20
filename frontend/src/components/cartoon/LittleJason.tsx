import { INK, type Weather } from '../../mood';

interface Props {
  /** -1 overjoyed … 1 inconsolable */
  m: number;
  weather: Weather;
  title: string;
  className?: string;
}

const SKIN = '#f6c9a0';
const HOODIE = '#7bafd4';
const HOODIE_DARK = '#5f97c0';
const HAIR = '#3b2a20';
const PHONES = '#ff5d4a';

/** Outlined limb: a thick ink stroke with a colored stroke on top. */
function Limb({ d, color = HOODIE }: { d: string; color?: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
    </>
  );
}

/**
 * Cartoon Jason: headphones, Carolina-blue hoodie. His face, brows, arms and
 * props follow the mood: foam finger when it's going well, hands in the hoodie
 * pocket when it isn't, tears when it's really bad.
 */
export default function LittleJason({ m, weather, title, className = '' }: Props) {
  const ecstatic = m <= -0.5;
  const happy = m < -0.2;
  const nervous = m > 0.05 && m <= 0.5;
  const crying = m > 0.5;
  const brow = Math.max(0, m) * 20;
  const browLift = happy ? -5 : 0;
  const smile = -m * 24;

  return (
    <svg
      viewBox="0 0 240 290"
      className={className}
      role="img"
      aria-label={`Cartoon Jason, feeling ${title.toLowerCase()}`}
    >
      <ellipse cx="120" cy="280" rx="74" ry="9" fill={INK} opacity={0.18} />
      <g className={weather === 'stormy' ? 'jason-shiver' : 'jason-bob'}>
        {/* Arms behind the body */}
        {happy ? (
          <>
            <Limb d="M70 222 C54 236 48 252 50 266" />
            <Limb d="M170 220 C190 206 200 186 204 160" />
            {/* Foam finger */}
            <g className="foam-wave">
              <path
                d="M188 160 h34 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-34 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6 z"
                fill="#ffcf3f"
                stroke={INK}
                strokeWidth={5}
                strokeLinejoin="round"
              />
              <rect x="198" y="104" width="16" height="62" rx="8" fill="#ffcf3f" stroke={INK} strokeWidth={5} />
              <text
                x="205"
                y="179"
                textAnchor="middle"
                fontFamily="'Bagel Fat One', sans-serif"
                fontSize="15"
                fill={INK}
              >
                #1
              </text>
            </g>
          </>
        ) : (
          <>
            <Limb d="M72 222 C80 240 90 248 100 252" />
            <Limb d="M168 222 C160 240 150 248 140 252" />
          </>
        )}

        {/* Hoodie */}
        <path
          d="M56 282 C54 226 78 196 120 196 C162 196 186 226 184 282 Z"
          fill={HOODIE}
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d="M90 244 h60 a6 6 0 0 1 6 6 v18 h-72 v-18 a6 6 0 0 1 6 -6 z"
          fill={HOODIE_DARK}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M108 202 v24 M132 202 v24" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <circle cx="108" cy="229" r="4" fill={INK} />
        <circle cx="132" cy="229" r="4" fill={INK} />

        {/* Head */}
        <circle cx="120" cy="120" r="66" fill={SKIN} stroke={INK} strokeWidth={5} />
        <path
          d="M62 104 C64 58 104 40 136 48 C162 54 180 76 178 102 C164 86 144 82 128 90 C112 74 84 78 62 104 Z"
          fill={HAIR}
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />

        {/* Headphones */}
        <path d="M50 122 C48 34 192 34 190 122" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d="M50 122 C48 34 192 34 190 122" fill="none" stroke={PHONES} strokeWidth={6} strokeLinecap="round" />
        <rect x="36" y="100" width="28" height="48" rx="13" fill={PHONES} stroke={INK} strokeWidth={5} />
        <rect x="176" y="100" width="28" height="48" rx="13" fill={PHONES} stroke={INK} strokeWidth={5} />

        {/* Blush */}
        {happy && (
          <>
            <ellipse cx="86" cy="146" rx="11" ry="7" fill="#ff8fb8" opacity={0.75} />
            <ellipse cx="154" cy="146" rx="11" ry="7" fill="#ff8fb8" opacity={0.75} />
          </>
        )}

        {/* Brows */}
        <g transform={`translate(0 ${browLift}) rotate(${-brow} 98 94)`}>
          <path d="M86 96 h24" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
        <g transform={`translate(0 ${browLift}) rotate(${brow} 142 94)`}>
          <path d="M130 96 h24" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>

        {/* Eyes */}
        {ecstatic ? (
          <>
            <path d="M88 122 q10 -14 20 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d="M132 122 q10 -14 20 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </>
        ) : (
          <g className="jason-blink">
            <ellipse cx="98" cy="118" rx="7.5" ry={crying ? 6 : 10} fill={INK} />
            <ellipse cx="142" cy="118" rx="7.5" ry={crying ? 6 : 10} fill={INK} />
            <circle cx="100.5" cy="114" r="2.6" fill="#fff" />
            <circle cx="144.5" cy="114" r="2.6" fill="#fff" />
          </g>
        )}

        {/* Mouth */}
        {ecstatic ? (
          <g>
            <path d="M96 148 Q120 182 144 148 Z" fill="#7a2730" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M108 164 q12 10 24 0" fill="#ff7a8a" />
          </g>
        ) : crying ? (
          <path
            d="M98 160 q5.5 -7 11 0 t11 0 t11 0 t11 0"
            fill="none"
            stroke={INK}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d={`M98 154 Q120 ${154 + smile} 142 154`}
            fill="none"
            stroke={INK}
            strokeWidth={5}
            strokeLinecap="round"
          />
        )}

        {/* Sweat drop */}
        {nervous && (
          <path
            className="sweat-drop"
            d="M170 74 C164 86 162 92 168 96 C174 100 180 94 178 88 C177 84 174 80 170 74 Z"
            fill="#9fd8ff"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        )}

        {/* Tears */}
        {crying && (
          <>
            <path className="tear" d="M94 130 c-4 8 -5 12 0 15 c5 -3 4 -7 0 -15 z" fill="#7cc4ff" stroke={INK} strokeWidth={3} />
            <path
              className="tear tear-2"
              d="M146 130 c-4 8 -5 12 0 15 c5 -3 4 -7 0 -15 z"
              fill="#7cc4ff"
              stroke={INK}
              strokeWidth={3}
            />
          </>
        )}
      </g>
    </svg>
  );
}
