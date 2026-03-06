function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar mb-4">
      <input
        type="text"
        className="form-control search-bar__input"
        placeholder="🔍 Buscar producto..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  )
}

export default SearchBar