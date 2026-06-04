import { useParams, Link } from 'react-router-dom';
import { getPlayer } from '../api/sportsdb';
import { useFetch } from '../hooks/useFetch';
import LoadingSpinner from '../components/LoadingSpinner';

function PlayerDetail() {
  // useParams: grab the :id from the URL (e.g. /player/34145937)
  const { id } = useParams();

  // useEffect inside useFetch re-fetches the player whenever `id` changes
  const { data: player, loading, error } = useFetch(
    () => getPlayer(id),
    [id]
  );

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 text-lg">Error: {error}</p>
        <Link to="/" className="mt-4 inline-block text-blue-500 hover:underline">
          ← Back to Search
        </Link>
      </div>
    );
  }

  if (!player) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Player not found.</p>
        <Link to="/" className="mt-4 inline-block text-blue-500 hover:underline">
          ← Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Player header */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-10">
          <Link
            to={player.idTeam ? `/team/${player.idTeam}` : '/'}
            className="text-gray-400 hover:text-white text-sm mb-6 inline-block transition-colors"
          >
            ← Back to Team
          </Link>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {player.strThumb ? (
              <img
                src={player.strThumb}
                alt={player.strPlayer}
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-700"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-700 flex items-center justify-center text-6xl">
                👤
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold">{player.strPlayer}</h1>
              {player.strTeam && (
                <p className="text-blue-400 font-medium mt-1">{player.strTeam}</p>
              )}
              <div className="flex flex-wrap gap-3 mt-3">
                {player.strPosition && (
                  <span className="bg-blue-600 text-white text-sm font-medium px-3 py-1 rounded-full">
                    {player.strPosition}
                  </span>
                )}
                {player.strNationality && (
                  <span className="bg-gray-700 text-gray-200 text-sm px-3 py-1 rounded-full">
                    🌍 {player.strNationality}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Player details */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Info grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {player.dateBorn && (
            <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Born</p>
              <p className="text-gray-800 font-semibold text-sm">{player.dateBorn}</p>
            </div>
          )}
          {player.strHeight && (
            <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Height</p>
              <p className="text-gray-800 font-semibold text-sm">{player.strHeight}</p>
            </div>
          )}
          {player.strWeight && (
            <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Weight</p>
              <p className="text-gray-800 font-semibold text-sm">{player.strWeight}</p>
            </div>
          )}
          {player.strSport && (
            <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Sport</p>
              <p className="text-gray-800 font-semibold text-sm">{player.strSport}</p>
            </div>
          )}
        </div>

        {/* Bio */}
        {player.strDescriptionEN && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">Biography</h2>
            <p className="text-gray-600 leading-relaxed">{player.strDescriptionEN}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PlayerDetail;
