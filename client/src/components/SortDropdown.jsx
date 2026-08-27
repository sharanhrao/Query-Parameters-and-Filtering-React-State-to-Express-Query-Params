function SortDropdown({ value, onChange }) {
  return (
    <label className="sort-field">
      <span>Sort by</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
      </select>
    </label>
  );
}

export default SortDropdown;
