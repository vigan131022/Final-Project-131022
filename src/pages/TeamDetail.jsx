import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTeam, getTeamPlayers } from '../api/sportsdb';
import { useFetch } from '../hooks/useFetch';
import PlayerCard from '../components/PlayerCard';
import LoadingSpinner from '../components/LoadingSpinner';

function TeamDetail() {
  // useParams: grab the :id from the URL (e.g. /team/133604)
  const { id } = useParams();

  // useEffect is happening inside useFetch — it re-fetches whenever `id` changes
  const { data: team, loading: teamLoading, error: teamError } = useFetch(
    () => getTeam(id),
    [id]
  );

  const { data: players, loading: playersLoading } = useFetch(
    () => getTeamPlayers(id),
    [id]
  );

  // useMemo: sort the players list alphabetically by position.
  // Only recalculates when the `players` array changes — not on every render.
  const sortedPlayers = useMemo(() => {
    if (!players) return [];
    return [...players].sort((a, b) => {
      const posA = a.strPosition || 'Z'; // push players with no position to the end
      const posB = b.strPosition || 'Z';
      return posA.localeCompare(posB);
    });
  }, [players]);

  if (teamLoading) return <LoadingSpinner />;

  if (teamError) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 text-lg">Error: {teamError}</p>
        <Link to="/" className="mt-4 inline-block text-blue-500 hover:underline">
          ← Back to Search
        </Link>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Team not found.</p>
        <Link to="/" className="mt-4 inline-block text-blue-500 hover:underline">
          ← Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Team header banner */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <Link to="/" className="text-gray-400 hover:text-white text-sm mb-6 inline-block transition-colors">
            ← Back to Search
          </Link>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {team.strTeamBadge ? (
              <img
                src={team.strTeamBadge}
                alt={`${team.strTeam} badge`}
                className="w-28 h-28 object-contain"
              />
            ) : (
              <div className="w-28 h-28 bg-gray-700 rounded-full flex items-center justify-center text-5xl">
                ⚽
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold">{team.strTeam}</h1>
              {team.strLeague && (
                <p className="text-blue-400 font-medium mt-1">{team.strLeague}</p>
              )}
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-400">
                {team.strCountry && <span>🌍 {team.strCountry}</span>}
                {team.intFormedYear && <span>📅 Founded {team.intFormedYear}</span>}
                {team.strStadium && <span>🏟️ {team.strStadium}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Team description */}
        {team.strDescriptionEN && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-10">
            <h2 className="text-xl font-bold text-gray-800 mb-3">About</h2>
            <p className="text-gray-600 leading-relaxed line-clamp-4">
              {team.strDescriptionEN}
            </p>
          </div>
        )}

        {/* Player roster */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Squad</h2>
          {playersLoading ? (
            <LoadingSpinner />
          ) : sortedPlayers.length === 0 ? (
            <p className="text-gray-500 py-8">No player data available for this team.</p>
          ) : (
            <>
              <p className="text-gray-500 text-sm mb-5">
                {sortedPlayers.length} players · sorted by position
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {sortedPlayers.map((player) => (
                  <PlayerCard key={player.idPlayer} player={player} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeamDetail;
