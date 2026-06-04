// SearchBar receives the input ref from the parent so the parent can auto-focus it.
function SearchBar({ value, onChange, onSearch, inputRef }) {
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      onSearch();
    }
  }

  return (
    <div className="flex gap-2 w-full max-w-xl">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search for a team... e.g. Arsenal"
        className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
      />
      <button
        onClick={onSearch}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
