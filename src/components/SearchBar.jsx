export default function SearchBar({ search, setSearch }) {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="Buscar término..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
