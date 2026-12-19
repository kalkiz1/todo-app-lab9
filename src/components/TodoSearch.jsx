import { useRef } from "react";

export default function TodoSearch({ value, onChange, isSearching, history, onClearHistory }) {
  const inputRef = useRef(null);
  function clearSearch() { onChange(""); inputRef.current?.focus(); }
  return (
    <>
    <div className="todo-search">
      <div className="todo-search-field">
        <input ref={inputRef} type="search" className="todo-search-input" value={value}
          placeholder="Поиск по задачам" aria-label="Поиск по задачам"
          onChange={e => onChange(e.target.value)} onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); clearSearch(); } }} />
        {isSearching && <span className="search-status" aria-live="polite">Поиск...</span>}
      </div>
      {value !== "" && <button type="button" className="search-clear" onClick={clearSearch}>Очистить</button>}
    </div>
    {history.length > 0 && <div className="search-history"><span>Недавние:</span>{history.map(query => <button key={query} className="history-tag" onClick={() => onChange(query)}>{query}</button>)}<button className="history-clear" onClick={onClearHistory}>Очистить историю</button></div>}
    </>
  );
}
