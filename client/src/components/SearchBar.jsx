function SearchBar({ value, onChange }) {
  return (
    <label className="search-field">
      <span>Search threads</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Try: react, vite, postgres..."
        type="search"
      />
    </label>
  );
}

export default SearchBar;
