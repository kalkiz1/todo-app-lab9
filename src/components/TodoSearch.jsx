export default function TodoSearch({ value, onChange, isSearching }) {
  return (
    <div className="todo-search">
      <div className="todo-search-field">
        <input type="search" className="todo-search-input" value={value}
          placeholder="Поиск по задачам" aria-label="Поиск по задачам"
          onChange={e => onChange(e.target.value)} />
        {isSearching && <span className="search-status" aria-live="polite">Поиск...</span>}
      </div>
      {value !== "" && <button type="button" className="search-clear" onClick={() => onChange("")}>Очистить</button>}
    </div>
  );
}
