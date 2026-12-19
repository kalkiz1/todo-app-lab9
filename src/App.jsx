
import { useState, useEffect, useMemo, useRef } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoFilters from "./components/TodoFilters.jsx";
import TodoList from "./components/TodoList.jsx";

import TodoSearch from "./components/TodoSearch.jsx";
import { useDebounce } from "./hooks/useDebounce.js";
import { searchTodos } from "./api/todosApi.js";

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("todos") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const [history, setHistory] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem("todo-search-history") || "[]"); return Array.isArray(saved) ? saved.filter(x => typeof x === "string").slice(0, 5) : []; } catch { return []; }
  });
  useEffect(() => { localStorage.setItem("todo-search-history", JSON.stringify(history)); }, [history]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [retry, setRetry] = useState(0);
  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);
  const activeRequest = useRef(null);

  function changeSearch(value) {
    if (value.trim() !== trimmedQuery) {
      activeRequest.current?.abort();
      setSearchResults(null);
      setSearchError("");
      setIsSearching(Boolean(value.trim()));
      if (value.trim() === debouncedQuery) setRetry(n => n + 1);
    }
    setSearchQuery(value);
  }

  useEffect(() => {
    if (!debouncedQuery || trimmedQuery !== debouncedQuery) return;
    const controller = new AbortController();
    activeRequest.current = controller;
    setIsSearching(true);
    setSearchError("");
    searchTodos(debouncedQuery, { signal: controller.signal }).then(matched => {
      if (controller.signal.aborted) return;
      setSearchResults(matched);
      if (matched.length) setHistory(old => [debouncedQuery, ...old.filter(q => q.toLowerCase() !== debouncedQuery.toLowerCase())].slice(0, 5));
      setIsSearching(false);
    }).catch(err => {
      if (err.name === "AbortError" || controller.signal.aborted) return;
      setSearchError(err.message || "Не удалось выполнить поиск");
      setIsSearching(false);
    });
    return () => controller.abort();
  }, [debouncedQuery, retry, trimmedQuery]);

  const isSearchActive = Boolean(trimmedQuery);
  const visibleBaseTodos = useMemo(() => {
    if (!isSearchActive) return todos;
    if (searchResults === null) return [];
    const todosById = new Map(todos.map(todo => [todo.id, todo]));
    const matched = searchResults.map(item => todosById.get(item.id)).filter(Boolean);
    const matchedIds = new Set(matched.map(todo => todo.id));
    const query = trimmedQuery.toLowerCase();
    // Изменённые и новые задачи тоже должны совпадать с текущим запросом.
    return [...matched, ...todos.filter(todo => !matchedIds.has(todo.id))]
      .filter(todo => todo.text.toLowerCase().includes(query));
  }, [isSearchActive, searchResults, todos, trimmedQuery]);

  function addTodo(text) {
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
      },
    ]);
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );
  }

  function editTodo(id, text) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text } : todo
      )
    );
  }

  function clearCompleted() {
    setTodos((prev) =>
      prev.filter((todo) => !todo.completed)
    );
  }

  const filteredTodos = visibleBaseTodos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;

    return true;
  });

  const activeCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedCount = todos.length - activeCount;

  const progress = todos.length
    ? Math.round((completedCount / todos.length) * 100)
    : 0;

  return (
    <main className="container">
      <header className="header">
        <span className="eyebrow">PERSONAL PRODUCTIVITY</span>
        <h1>My<span>Tasks.</span></h1>
        <p>Организуй задачи. Управляй своим временем.</p>
      </header>

      <section className="stats">
        <div className="stat">
          <span>Всего задач</span>
          <strong>{todos.length}</strong>
        </div>

        <div className="stat">
          <span>Активные</span>
          <strong>{activeCount}</strong>
        </div>

        <div className="stat">
          <span>Выполнено</span>
          <strong>{completedCount}</strong>
        </div>
      </section>

      <section className="progress-card">
        <div className="progress-header">
          <span>Прогресс выполнения</span>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <section className="todo-panel">
        <TodoForm onAdd={addTodo} />

        <TodoSearch value={searchQuery} onChange={changeSearch} isSearching={isSearching} history={history} onClearHistory={() => setHistory([])} />

        {isSearchActive && !isSearching && !searchError && <p className="search-count" role="status">Найдено: {filteredTodos.length} из {todos.length}</p>}

        <TodoFilters
          filter={filter}
          onChange={setFilter}
        />

        <TodoList
          todos={filteredTodos}
          query={isSearchActive ? trimmedQuery : ""}
          filter={filter}
          totalCount={todos.length}
          isSearchActive={isSearchActive}
          isSearching={isSearching}
          searchError={searchError}
          onRetry={() => setRetry(n => n + 1)}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        <footer className="todo-footer">
          <span>Осталось задач: {activeCount}</span>

          <button
            className="clear-button"
            disabled={completedCount === 0}
            onClick={clearCompleted}
          >
            Очистить выполненные
          </button>
        </footer>
      </section>

      <p className="hint">
        Двойной клик по задаче — редактирование
      </p>
    </main>
  );
}
