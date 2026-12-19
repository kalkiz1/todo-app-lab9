import { useState, useId } from "react";
import { MAX_TODO_LENGTH, validateTodoTitle } from "../utils/todoValidation.js";

function Highlight({ text, query }) {
  const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (index < 0) return text;
  return <>{text.slice(0, index)}<mark>{text.slice(index, index + query.length)}</mark>{text.slice(index + query.length)}</>;
}

export default function TodoItem({ todo, query, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);
  const [touched, setTouched] = useState(false);
  const errorId = useId();
  const counterId = useId();
  const error = validateTodoTitle(text);
  const tooLong = text.length > MAX_TODO_LENGTH;
  const showError = Boolean(error) && (touched || tooLong);

  function startEdit() {
    setText(todo.text);
    setTouched(false);
    setEditing(true);
  }

  function saveEdit() {
    setTouched(true);
    if (error) return;
    onEdit(todo.id, text.trim());
    setEditing(false);
  }

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)}
        aria-label={`Отметить выполнение: ${todo.text}`} />
      {editing ? (
        <div className="edit-field">
          <input className={`edit-input ${showError ? "is-invalid" : ""}`}
            value={text} autoFocus onChange={e => setText(e.target.value)}
            onBlur={saveEdit} aria-label="Редактирование задачи" aria-invalid={showError}
            aria-describedby={showError ? `${errorId} ${counterId}` : counterId}
            onKeyDown={e => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") setEditing(false);
            }} />
          <div className="todo-form-meta">
            {showError && <p className="form-error" id={errorId} role="alert">{error}</p>}
            <span className={`char-counter ${tooLong ? "is-over" : text.length >= 85 ? "is-near" : ""}`} id={counterId}>{text.length} / {MAX_TODO_LENGTH}</span>
          </div>
        </div>
      ) : (
        <span className="todo-text" title="Двойной клик для редактирования" onDoubleClick={startEdit}><Highlight text={todo.text} query={query} /></span>
      )}
      {!editing && <button className="edit-button" onClick={startEdit} aria-label="Редактировать задачу">✎</button>}
      <button className="delete-button" onClick={() => onDelete(todo.id)} aria-label="Удалить задачу">×</button>
    </li>
  );
}
