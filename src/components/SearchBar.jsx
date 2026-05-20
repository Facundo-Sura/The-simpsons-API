function SearchBar({ value, onChange }) {
  return (
    <div className="field">
      <div className="control has-icons-left">
        <input
          className="input is-medium"
          type="text"
          placeholder="Buscar personaje..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="icon is-left">
          <i className="fas fa-search"></i>
        </span>
      </div>
    </div>
  )
}

export default SearchBar
