import type { DepressionData } from '../types';
import { shortName } from '../mood';

const BAR_COLORS = ['#ff6b5b', '#ffcf3f', '#9fc9ff', '#9be7a8', '#ff9ec7', '#c6b4ff', '#ffb36b'];

/** "Who to blame": each team's share of the misery as a chunky striped bar. */
export default function DepressionBreakdown({ data }: { data: DepressionData }) {
  const rows = Object.entries(data.breakdown)
    .map(([name, e]) => ({ name, score: e.score || 0 }))
    .sort((a, b) => b.score - a.score);
  const max = Math.max(1, ...rows.map((r) => r.score));
  const total = rows.reduce((s, r) => s + r.score, 0);

  return (
    <section>
      <p className="kicker">Score contributors</p>
      <h2 className="section-title">Who to blame</h2>
      {rows.length === 0 ? (
        <p className="mt-4">Nobody, for once.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((r, i) => (
            <li key={r.name}>
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <span className="font-semibold truncate">
                  {r.name}
                  {i === 0 && <span className="culprit-badge">#1 culprit</span>}
                </span>
                <span className="hand text-lg shrink-0">
                  {total > 0 ? Math.round((r.score / total) * 100) : 0}% of the pain
                </span>
              </div>
              <div className="blame-track">
                <div
                  className="blame-bar"
                  style={{
                    width: `${Math.max(6, (r.score / max) * 100)}%`,
                    background: BAR_COLORS[i % BAR_COLORS.length],
                    animationDelay: `${0.08 * i}s`,
                  }}
                  title={`${shortName(r.name)}: ${r.score.toFixed(1)} points`}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
