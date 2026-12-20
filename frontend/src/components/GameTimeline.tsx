import type { Game } from '../types';

/** Recent results as a crumpled-looking receipt: "Mood Mart, itemized emotional charges". */
export default function GameTimeline({ games, level }: { games: Game[]; level?: string }) {
  const shown = games.slice(0, 10);
  const wins = shown.filter((g) => g.result === 'W' || g.result === 'P1').length;
  const losses = shown.filter((g) => g.result === 'L' || g.result === 'DNF').length;

  return (
    <section>
      <p className="kicker">Verified games only</p>
      <h2 className="section-title">The receipts</h2>
      <div className="receipt mt-6">
        <div className="text-center">
          <p className="font-receipt text-lg font-bold tracking-widest">MOOD MART</p>
          <p className="font-receipt text-xs">itemized emotional charges</p>
        </div>
        <div className="receipt-rule" />
        {shown.length === 0 ? (
          <p className="font-receipt text-sm text-center py-4">No purchases. Suspicious.</p>
        ) : (
          <ul className="space-y-2.5">
            {shown.map((g, i) => {
              const win = g.result === 'W' || g.result === 'P1';
              const loss = g.result === 'L' || g.result === 'DNF';
              const score =
                g.team_score != null && g.opponent_score != null ? `${g.team_score}-${g.opponent_score}` : g.result;
              return (
                <li key={i} className="font-receipt text-sm">
                  <div className="flex gap-2">
                    <span className={`w-7 shrink-0 font-bold ${win ? 'text-grass-dark' : loss ? 'text-tomato' : ''}`}>
                      {g.result}
                    </span>
                    <span className="flex-1 min-w-0 truncate">
                      {g.team}
                      {g.opponent ? ` v ${g.opponent}` : ''}
                    </span>
                    <span className="shrink-0 tabular-nums">{score}</span>
                  </div>
                  <div className="pl-9 text-xs opacity-60">
                    {g.sport} · {g.date}
                    {g.is_rivalry ? ' · RIVALRY (+tax)' : ''}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <div className="receipt-rule" />
        <div className="font-receipt text-sm space-y-1">
          <div className="flex justify-between">
            <span>WINS</span>
            <span>{wins}</span>
          </div>
          <div className="flex justify-between">
            <span>LOSSES</span>
            <span>{losses}</span>
          </div>
          <div className="flex justify-between font-bold text-base pt-1">
            <span>NET FEELINGS</span>
            <span>{(level || '?').toUpperCase()}</span>
          </div>
        </div>
        <p className="font-receipt text-[11px] text-center mt-4 opacity-70">NO REFUNDS ON HEARTBREAK</p>
      </div>
    </section>
  );
}
