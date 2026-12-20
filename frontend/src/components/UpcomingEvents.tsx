import type { Team, UpcomingEvent } from '../types';
import { getTeamLogo } from '../utils/teamIcons';

/** Upcoming games as ticket stubs, each tagged with how nervous Jason should be. */
export default function UpcomingEvents({ events, teams }: { events: UpcomingEvent[]; teams: Team[] }) {
  const pointsFor = (e: UpcomingEvent) =>
    teams.find((t) => t.name === e.team && t.sport === e.sport)?.depression_points ?? 0;

  return (
    <section>
      <p className="kicker">Next on the schedule</p>
      <h2 className="section-title">Coming up</h2>
      {events.length === 0 ? (
        <p className="mt-4">Nothing scheduled. Rest, Jason.</p>
      ) : (
        <ul className="mt-6 grid sm:grid-cols-2 gap-4">
          {events.map((e, i) => {
            const p = pointsFor(e);
            const vibe = p > 1 ? { t: 'brace yourself', c: 'bg-tomato text-white' } : p < -1 ? { t: 'should be fun', c: 'bg-grass' } : { t: 'coin flip', c: 'bg-sun' };
            return (
              <li key={i} className="ticket">
                <div className="ticket-main">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 shrink-0">{getTeamLogo(e.team, e.sport)}</div>
                    <p className="font-semibold leading-tight min-w-0">
                      {e.team}
                      <span className="hand text-lg mx-1.5">vs</span>
                      {e.opponent}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-2 flex-wrap">
                    <span className={`effect-tag ${vibe.c}`}>{vibe.t}</span>
                    <span className="text-xs text-ink/60 uppercase tracking-wider">{e.sport}</span>
                  </div>
                </div>
                <div className="ticket-stub">
                  <span className="font-display text-base leading-tight text-center">{e.date}</span>
                  <span className="hand text-base">{e.is_home ? 'home' : 'away'}</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
