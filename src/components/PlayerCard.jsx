import { Link } from 'react-router-dom';

function PlayerCard({ player }) {
  return (
    <Link
      to={`/player/${player.idPlayer}`}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 flex items-center gap-4 border border-gray-100 hover:border-blue-300"
    >
      {player.strThumb ? (
        <img
          src={`${player.strThumb}/preview`}
          alt={player.strPlayer}
          className="w-14 h-14 rounded-full object-cover border-2 border-gray-200 flex-shrink-0"
        />
      ) : (
        <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-xl flex-shrink-0">
          👤
        </div>
      )}
      <div className="min-w-0">
        <p className="text-gray-900 font-semibold truncate">{player.strPlayer}</p>
        {player.strPosition && (
          <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
            {player.strPosition}
          </span>
        )}
        {player.strNationality && (
          <p className="text-gray-400 text-xs mt-1">{player.strNationality}</p>
        )}
      </div>
    </Link>
  );
}

export default PlayerCard;
