
import TodoItem from "./TodoItem.jsx";

export default function TodoList({
    todos,
    onToggle,
    onDelete,
    onEdit,
}) {
    if (todos.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">✓</div>
                <h3>Задач пока нет</h3>
                <p>В этом разделе нет задач</p>
            </div>
        );
    }

    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </ul>
    );
}
