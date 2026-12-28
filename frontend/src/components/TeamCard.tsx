import { useState } from 'react';
import type { Team } from '../types';
import { getTeamLogo } from '../utils/teamIcons';
import { effectOf } from '../mood';

interface Props {
  team: Team;
  activityLabel?: string;
  index?: number;
}

const TILTS = ['-1.2deg', '0.8deg', '-0.6deg', '1.3deg', '-1deg', '0.5deg'];

const fadeLabel = (fade: number) => (fade < 0.01 ? 'under 1%' : `${Math.round(fade * 100)}%`);

/** One result as a little game ball: green check, red X, or a gold position. */
function ResultBall({ result }: { result: string }) {
  const win = result === 'W' || result === 'P1';
  const loss = result === 'L' || result === 'DNF';
  const bg = win ? '#6fd38a' : loss ? '#ff6b5b' : result.startsWith('P') ? '#ffcf3f' : '#e8e2d4';
  const label = win ? 'Win' : loss ? (result === 'DNF' ? 'Did not finish' : 'Loss') : result;
  return (
    <span className="result-ball" style={{ background: bg }} title={label} aria-label={label}>
      {win ? '✓' : loss ? '✕' : result.replace('P', '')}
    </span>
  );
}

export default function TeamCard({ team, activityLabel, index = 0 }: Props) {
  const [open, setOpen] = useState(false);
  const points = team.depression_points ?? 0;
  const effect = effectOf(points);
  const streak = (team.recent_streak || []).slice(0, 5);
  const tagClass =
    effect.tone === 'worse' ? 'bg-tomato text-white' : effect.tone === 'better' ? 'bg-grass text-ink' : 'bg-cloud text-ink';

  return (
    <article
      className="sticker-card team-sticker bg-white flex flex-col"
      style={{ ['--tilt' as string]: TILTS[index % TILTS.length], animationDelay: `${0.05 * index}s` }}
    >
      <button type="button" className="text-left p-4 sm:p-5 flex-1 flex flex-col" onClick={() => setOpen(!open)} aria-expanded={open}>
        <div className="flex items-start gap-3">
          <div className="logo-badge">{getTeamLogo(team.name, team.sport)}</div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-xl leading-tight">{team.name}</h3>
            <span className="sport-pill">{team.sport}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="font-display text-[2rem] leading-none tabular-nums whitespace-nowrap">{team.record}</p>
          {streak.length > 0 && (
            <div className="flex gap-1" aria-label="Recent results, newest first">
              {streak.map((r, i) => (
                <ResultBall key={i} result={r} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className={`effect-tag ${tagClass}`}>
            {effect.tone === 'worse' ? '☁' : effect.tone === 'better' ? '☀' : '〰'} {effect.label}
          </span>
          {effect.tone !== 'meh' && (
            <span className="font-display text-lg tabular-nums">
              {points > 0 ? '+' : '−'}
              {Math.abs(points).toFixed(1)}
            </span>
          )}
        </div>

        {team.season_fade != null && team.season_fade < 0.99 && (
          <p className="mt-3 text-xs text-ink/60">Last season, fading. Counts {fadeLabel(team.season_fade)} now.</p>
        )}
        {activityLabel && <p className="mt-3 text-xs text-ink/60 line-clamp-2">{activityLabel}</p>}
      </button>

      {open && (
        <div className="px-4 sm:px-5 pb-5 animate-panel-expand overflow-hidden">
          <div className="dashed-rule pt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <span>Jason expected</span>
              <span className="font-semibold">{team.jasons_expectations ?? team.expected_performance ?? '?'}/10</span>
            </div>
            {team.championship_position != null && (
              <div className="flex justify-between gap-3">
                <span>Championship</span>
                <span className="font-semibold">P{team.championship_position}</span>
              </div>
            )}
            {team.recent_dnfs != null && team.recent_dnfs > 0 && (
              <div className="flex justify-between gap-3 text-tomato">
                <span>Recent DNFs</span>
                <span className="font-semibold">{team.recent_dnfs}</span>
              </div>
            )}
            {Object.entries(team.breakdown).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 text-xs">
                <span className="truncate">{k}</span>
                <span className={`font-semibold shrink-0 ${v >= 0 ? 'text-tomato' : 'text-grass-dark'}`}>
                  {v >= 0 ? '+' : '−'}
                  {Math.abs(v).toFixed(1)}
                </span>
              </div>
            ))}
            {team.notes && <p className="hand text-lg pt-1">{team.notes}</p>}
          </div>
        </div>
      )}
    </article>
  );
}
