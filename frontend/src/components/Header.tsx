import { useState } from 'react';
import { refreshData } from '../api';

interface Props {
  lastUpdated: string | null;
  onRefresh: () => void;
}

/** Thin strip above the hero: when the feelings were last checked, plus links. */
export default function Header({ lastUpdated, onRefresh }: Props) {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const reload = async () => {
    setBusy(true);
    setNote(null);
    try {
      const result = await refreshData();
      onRefresh();
      setNote(result.message || 'Reloaded.');
    } catch {
      setNote('Could not reload. Jason is probably fine.');
    } finally {
      setBusy(false);
    }
  };

  const time = (() => {
    if (!lastUpdated) return 'never';
    try {
      return new Date(lastUpdated).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    } catch {
      return 'recently';
    }
  })();

  return (
    <header className="bg-paper border-b-4 border-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="hand text-lg leading-tight">
          feelings last checked <span className="font-bold">{time}</span>
          {note && <span className="block sm:inline sm:ml-3 text-ink/70">· {note}</span>}
        </p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={reload} disabled={busy} className="chunky-btn chunky-btn-sm bg-sun">
            {busy ? 'checking…' : '↻ Reload'}
          </button>
          <a href="https://www.jasonindata.com" className="chunky-btn chunky-btn-sm bg-white">
            Portfolio
          </a>
          <a
            href="https://github.com/Thespaceblade/Depression-Dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="chunky-btn chunky-btn-sm bg-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
