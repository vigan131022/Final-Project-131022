import { Link } from 'react-router-dom';

function TeamCard({ team }) {
  return (
    <Link
      to={`/team/${team.idTeam}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-5 flex flex-col items-center gap-3 border border-gray-100 hover:border-blue-300"
    >
      {team.strTeamBadge ? (
        <img
          src={team.strTeamBadge}
          alt={`${team.strTeam} badge`}
          className="w-20 h-20 object-contain"
        />
      ) : (
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-3xl">
          ⚽
        </div>
      )}
      <div className="text-center">
        <h3 className="text-gray-900 font-bold text-lg leading-tight">{team.strTeam}</h3>
        {team.strLeague && (
          <p className="text-gray-500 text-sm mt-1">{team.strLeague}</p>
        )}
        {team.strCountry && (
          <p className="text-gray-400 text-xs mt-0.5">{team.strCountry}</p>
        )}
      </div>
    </Link>
  );
}

export default TeamCard;
