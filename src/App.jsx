
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoFilters from "./components/TodoFilters.jsx";
import TodoList from "./components/TodoList.jsx";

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

  const filteredTodos = todos.filter((todo) => {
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

        <TodoFilters
          filter={filter}
          onChange={setFilter}
        />

        <TodoList
          todos={filteredTodos}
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
