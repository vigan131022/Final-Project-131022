import { useState, useEffect, useCallback, useRef } from 'react';
import { searchTeams } from '../api/sportsdb';
import SearchBar from '../components/SearchBar';
import TeamCard from '../components/TeamCard';
import LoadingSpinner from '../components/LoadingSpinner';

function Search() {
  // useState: track what the user is typing, the results, and request status
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // useRef #1: auto-focus the search input when the page first loads
  const inputRef = useRef(null);

  // useRef #2: holds the debounce timer ID so we can cancel it
  const debounceTimer = useRef(null);

  // Auto-focus the input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Shared search runner — used by both the button click and the debounce timer.
  // Extracted so there is only ONE place that calls the API.
  async function runSearch(term) {
    const trimmed = term.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const teams = await searchTeams(trimmed);
      setResults(teams);
    } catch (err) {
      setError('Could not reach the API. The free key has rate limits — wait a moment and try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  // useCallback: stable reference so SearchBar doesn't re-render on every keystroke.
  // Uses debounceTimer to ignore extra clicks — if the user clicks Search 3 times fast,
  // only the first click goes through until the 600ms window passes.
  const handleSearch = useCallback(() => {
    if (debounceTimer.current) return; // already waiting — ignore the extra click

    runSearch(query);

    // Block further clicks for 600ms so the free API isn't spammed
    debounceTimer.current = setTimeout(() => {
      debounceTimer.current = null;
    }, 600);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // Just update the query as the user types — no auto-search.
  // Search only happens when the user presses Enter or clicks the button.
  function handleQueryChange(value) {
    setQuery(value);
    if (!value.trim()) {
      setResults([]);
      setHasSearched(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero section */}
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-3">Explore Sports Teams</h1>
          <p className="text-gray-400 text-lg mb-8">
            Search for any team and discover their players
          </p>
          <div className="flex justify-center">
            <SearchBar
              value={query}
              onChange={handleQueryChange}
              onSearch={handleSearch}
              inputRef={inputRef}
            />
          </div>
        </div>
      </div>

      {/* Results section */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        {loading && <LoadingSpinner />}

        {error && (
          <div className="text-center py-10">
            <p className="text-red-500 text-lg">Something went wrong: {error}</p>
          </div>
        )}

        {!loading && hasSearched && results.length === 0 && !error && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-gray-500 text-xl">No teams found for &quot;{query}&quot;</p>
            <p className="text-gray-400 text-sm mt-2">Try a different search term</p>
          </div>
        )}

        {!hasSearched && (
          <div className="text-center py-16">
            <p className="text-6xl mb-4">🏆</p>
            <p className="text-gray-400 text-lg">Search for a team to get started</p>
          </div>
        )}

        {results.length > 0 && !loading && (
          <>
            <p className="text-gray-500 text-sm mb-5">
              Found <span className="font-semibold text-gray-700">{results.length}</span> team{results.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {results.map((team) => (
                <TeamCard key={team.idTeam} team={team} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Search;
