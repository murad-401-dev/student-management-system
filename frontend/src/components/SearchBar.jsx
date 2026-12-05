// SearchBar: user types a name or student ID to filter the table
function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="card search">
      <h2>Search Student</h2>
      <input
        type="text"
        placeholder="Search by name or student ID..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
