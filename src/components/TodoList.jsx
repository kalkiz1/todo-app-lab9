import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, onToggle, onDelete, onEdit, query, filter, totalCount, isSearchActive, isSearching, searchError, onRetry }) {
  if (searchError) return <div className="empty-state"><p role="alert">{searchError}</p><button className="search-clear" onClick={onRetry}>Повторить</button></div>;
  if (isSearching && isSearchActive) return <p className="empty-state" role="status">Поиск задач...</p>;
  if (todos.length === 0) {
    const message = isSearchActive ? "По вашему запросу задачи не найдены" : totalCount === 0 ? "Задач пока нет" : filter === "active" ? "Активных задач нет" : "Выполненных задач нет";
    return <div className="empty-state"><div className="empty-icon">✓</div><h3>{message}</h3></div>;
  }
  return (
    <ul className="todo-list">
      {todos.map(todo => <TodoItem key={todo.id} todo={todo} query={query} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />)}
    </ul>
  );
}
