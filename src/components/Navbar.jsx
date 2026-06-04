import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white hover:text-blue-400 transition-colors">
          <span className="text-2xl">⚽</span>
          <span>Sports Explorer</span>
        </Link>
        <Link
          to="/"
          className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
        >
          Search Teams
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
