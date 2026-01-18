function Filter({ setSelectedCategory }) {
  return (
    <select
      onChange={(e) => setSelectedCategory(e.target.value)}
      className="filter"
    >
      <option value="">All Categories</option>
      <option value="React">React</option>
      <option value="JavaScript">JavaScript</option>
      <option value="CSS">CSS</option>
    </select>
  );
}

export default Filter;
