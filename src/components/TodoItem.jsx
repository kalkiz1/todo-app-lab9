
import { useState } from "react";

export default function TodoItem({
    todo,
    onToggle,
    onDelete,
    onEdit,
}) {
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(todo.text);

    function saveEdit() {
        if (text.trim()) {
            onEdit(todo.id, text.trim());
        } else {
            setText(todo.text);
        }

        setEditing(false);
    }

    return (
        <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                aria-label="Отметить выполнение"
            />

            {editing ? (
                <input
                    className="edit-input"
                    value={text}
                    autoFocus
                    onChange={(e) => setText(e.target.value)}
                    onBlur={saveEdit}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit();

                        if (e.key === "Escape") {
                            setText(todo.text);
                            setEditing(false);
                        }
                    }}
                />
            ) : (
                <span
                    className="todo-text"
                    title="Двойной клик для редактирования"
                    onDoubleClick={() => {
                        setText(todo.text);
                        setEditing(true);
                    }}
                >
                    {todo.text}
                </span>
            )}

            <button
                className="delete-button"
                onClick={() => onDelete(todo.id)}
                aria-label="Удалить задачу"
            >
                ×
            </button>
        </li>
    );
}
