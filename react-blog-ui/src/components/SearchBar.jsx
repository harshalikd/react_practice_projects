function SearchBar({ searchText, setSearchText }) {
  return (
    <input
      type="text"
      placeholder="Search blog posts..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      className="search"
    />
  );
}

export default SearchBar;
