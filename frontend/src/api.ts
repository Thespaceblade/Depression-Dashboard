import type { DepressionData, TeamsData, RecentGamesData, UpcomingEventsData } from './types';

/**
 * The dashboard is a static site. scripts/build_static_api.py runs each
 * handler in api/ at build time and saves its answer to /data/<name>.json.
 * The source data refreshes every 6 hours (auto-update GitHub Action), and
 * each refresh redeploys the site.
 */
async function getJson<T>(name: string, action: string): Promise<T> {
  const response = await fetch(`/data/${name}.json`, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Failed to ${action} (${response.status})`);
  }
  return response.json();
}

export const fetchDepression = () => getJson<DepressionData>('depression', 'fetch depression data');
export const fetchTeams = () => getJson<TeamsData>('teams', 'fetch teams data');
export const fetchRecentGames = () => getJson<RecentGamesData>('recent-games', 'fetch recent games');
export const fetchUpcomingEvents = () =>
  getJson<UpcomingEventsData>('upcoming-events', 'fetch upcoming events');

export type RefreshResult = {
  success: boolean;
  refreshed: boolean;
  mode?: 'scheduled' | string;
  message?: string;
  timestamp?: string;
};

/** Nothing to refresh on the server: the button just re-reads the data files. */
export async function refreshData(): Promise<RefreshResult> {
  return {
    success: true,
    refreshed: false,
    mode: 'scheduled',
    message: 'Dashboard reloaded. Sports records update every 6 hours.',
    timestamp: new Date().toISOString(),
  };
}
