function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <label className="search-field">
      <span className="sr-only">Buscar produtos</span>
      <span aria-hidden="true">🔎</span>
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Buscar por nome ou categoria..."
      />
    </label>
  );
}

export default SearchBar;
