import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import DepressionScoreCard from './components/DepressionScoreCard';
import TeamCard from './components/TeamCard';
import GameTimeline from './components/GameTimeline';
import DepressionBreakdown from './components/DepressionBreakdown';
import UpcomingEvents from './components/UpcomingEvents';
import ErrorFallback from './components/ErrorFallback';
import FieldReport from './components/FieldReport';
import LittleJason from './components/cartoon/LittleJason';
import { fetchDepression, fetchTeams, fetchRecentGames, fetchUpcomingEvents } from './api';
import type { DepressionData, TeamsData, RecentGamesData, UpcomingEventsData } from './types';

function App() {
  const [depressionData, setDepressionData] = useState<DepressionData | null>(null);
  const [teamsData, setTeamsData] = useState<TeamsData | null>(null);
  const [gamesData, setGamesData] = useState<RecentGamesData | null>(null);
  const [upcomingEventsData, setUpcomingEventsData] = useState<UpcomingEventsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [depression, teams, games, upcoming] = await Promise.all([
        fetchDepression(),
        fetchTeams(),
        fetchRecentGames(),
        fetchUpcomingEvents(),
      ]);

      setDepressionData(depression);
      setTeamsData(teams);
      setGamesData(games);
      setUpcomingEventsData(upcoming);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, []);

  const teamKey = (name: string, sport: string) =>
    `${name.toLowerCase()}|${sport.toLowerCase()}`;

  const activityMap = useMemo(() => {
    if (!gamesData?.games) return new Map<string, { label: string; order: number }>();

    const map = new Map<string, { label: string; order: number }>();
    const total = gamesData.games.length;

    gamesData.games.forEach((game, index) => {
      const key = teamKey(game.team, game.sport);
      if (map.has(key)) return;

      const labelParts: string[] = [];
      if (game.date) labelParts.push(game.date);
      if (game.result && game.result !== '?') labelParts.push(`Result: ${game.result}`);
      if (game.opponent) labelParts.push(`vs ${game.opponent}`);

      map.set(key, {
        label: labelParts.join(' • ') || 'Recent action logged',
        order: total - index,
      });
    });

    return map;
  }, [gamesData]);

  const sortedTeams = useMemo(() => {
    if (!teamsData?.teams) return [];

    return teamsData.teams
      .map((team, index) => {
        const key = teamKey(team.name, team.sport);
        const activity = activityMap.get(key);

        return {
          team,
          activityLabel: activity?.label,
          order: activity?.order ?? 0,
          fallbackIndex: index,
        };
      })
      .sort((a, b) => {
        if (b.order === a.order) return a.fallbackIndex - b.fallbackIndex;
        return b.order - a.order;
      });
  }, [teamsData, activityMap]);

  if (loading && !depressionData) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center p-6">
        <div className="text-center">
          <LittleJason m={0.1} weather="cloudy" title="loading" className="w-[140px] mx-auto" />
          <p className="font-display text-3xl mt-2">Checking on Jason…</p>
          <p className="hand text-xl mt-1">tallying the wins, the losses, and the feelings</p>
        </div>
      </div>
    );
  }

  if (error && !depressionData) {
    return <ErrorFallback error={error} onRetry={loadData} />;
  }

  const teams = teamsData?.teams ?? [];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header lastUpdated={depressionData?.timestamp || null} onRefresh={loadData} />

      {depressionData && <DepressionScoreCard data={depressionData} teams={teams} />}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-20 sm:space-y-28">
        {depressionData && <FieldReport score={depressionData.score} level={depressionData.level} />}

        {sortedTeams.length > 0 && (
          <section>
            <p className="kicker">Most recent action first</p>
            <h2 className="section-title">The usual suspects</h2>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {sortedTeams.map(({ team, activityLabel }, i) => (
                <TeamCard key={`${team.name}-${team.sport}`} team={team} activityLabel={activityLabel} index={i} />
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-14 lg:gap-16 items-start">
          {depressionData && <DepressionBreakdown data={depressionData} />}
          {gamesData && <GameTimeline games={gamesData.games} level={depressionData?.level} />}
        </div>

        {upcomingEventsData && upcomingEventsData.events.length > 0 && (
          <UpcomingEvents events={upcomingEventsData.events} teams={teams} />
        )}

        <footer className="dashed-rule pt-10 pb-4 text-center">
          <p className="font-display text-2xl">Depression Dashboard</p>
          <p className="hand text-xl mt-1">
            built with love and an unhealthy attachment to the Cowboys
          </p>
          {depressionData && (
            <p className="mt-3 inline-block sport-pill">
              currently {depressionData.score.toFixed(1)} · {depressionData.level}
            </p>
          )}
        </footer>
      </main>
    </div>
  );
}

export default App;
