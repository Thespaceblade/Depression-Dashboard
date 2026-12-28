import type { DepressionData } from '../types';
import { shortName } from '../mood';

const BAR_COLORS = ['#ff6b5b', '#ffcf3f', '#9fc9ff', '#ff9ec7', '#c6b4ff', '#ffb36b'];

/** "Tar Heels (NCAA Football)" is too long for a phone; make it "Tar Heels Football". */
const displayName = (name: string) => {
  const [, team, sport] = name.match(/^(.*) \((?:NCAA )?(.*)\)$/) ?? [];
  return team ? `${shortName(team)} ${sport}` : name;
};

/** "Who to blame": how far each team moves the mood, biggest effect first. */
export default function DepressionBreakdown({ data }: { data: DepressionData }) {
  const rows = Object.entries(data.breakdown)
    .map(([name, e]) => ({ name, impact: e.mood_impact ?? 0 }))
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));
  const max = Math.max(0.1, ...rows.map((r) => Math.abs(r.impact)));
  const pain = rows.reduce((s, r) => s + Math.max(0, r.impact), 0);
  const culprit = rows.find((r) => r.impact >= 0.1)?.name;

  const label = (impact: number) => {
    if (Math.abs(impact) < 0.1) return 'not a factor';
    return impact > 0 ? `${Math.round((impact / pain) * 100)}% of the pain` : 'cheering him up';
  };

  return (
    <section>
      <h2 className="section-title">Who to blame</h2>
      {rows.length === 0 ? (
        <p className="mt-4">Nobody, for once.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((r, i) => (
            <li key={r.name}>
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <span className="font-semibold truncate">
                  {displayName(r.name)}
                  {r.name === culprit && <span className="culprit-badge">#1 culprit</span>}
                </span>
                <span className="hand text-lg shrink-0">
                  {label(r.impact)}
                </span>
              </div>
              <div className="blame-track">
                <div
                  className="blame-bar"
                  style={{
                    width: `${Math.max(2, (Math.abs(r.impact) / max) * 100)}%`,
                    background: r.impact < 0 ? '#9be7a8' : BAR_COLORS[i % BAR_COLORS.length],
                    animationDelay: `${0.08 * i}s`,
                  }}
                  title={`${displayName(r.name)}: ${r.impact > 0 ? '+' : ''}${r.impact.toFixed(1)} points`}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
